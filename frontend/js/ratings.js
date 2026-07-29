// public/js/ratings.js
// -----------------------------------------------------------------------
// Standalone module for the "book rating" feature.
// Kept separate from script.js on purpose: it listens for the
// 'books:rendered' custom event fired by displayBooks() in script.js,
// then fills in the rating column and powers the review modal.
// Relies on the global `currentUser`, `showToast`, `fetchWithLoading`
// helpers that already exist in script.js.
// -----------------------------------------------------------------------

(function () {
    'use strict';

    const processedBookIds = new Set();

    document.addEventListener('books:rendered', (event) => {
        const books = (event.detail && event.detail.books) || [];
        if (books.length === 0) return;
        loadRatingSummaries(books.map(b => b.id));
    });

    // Fallback in case ratings.js loads on a page where books were already
    // rendered before this script attached its listener (e.g. slow network).
    document.addEventListener('DOMContentLoaded', () => {
        const existingCells = document.querySelectorAll('.rating-cell[data-book-id]');
        if (existingCells.length > 0) {
            const bookIds = Array.from(existingCells).map(cell => cell.dataset.bookId);
            loadRatingSummaries(bookIds);
        }
    });

    // ---------------------------------------------------------------
    // Rating summary (stars + count) shown in the book list table
    // ---------------------------------------------------------------
    async function loadRatingSummaries(bookIds) {
        const uniqueIds = [...new Set(bookIds)];
        if (uniqueIds.length === 0) return;

        try {
            const response = await fetch(`/api/ratings/summary?bookIds=${uniqueIds.join(',')}`);
            if (!response.ok) return;
            const summaryMap = await response.json();

            uniqueIds.forEach(bookId => {
                const cell = document.querySelector(`.rating-cell[data-book-id="${bookId}"]`);
                if (!cell) return;

                const summary = summaryMap[bookId] || { averageRating: 0, reviewCount: 0 };
                cell.innerHTML = renderRatingCell(bookId, summary);
                processedBookIds.add(bookId);
            });
        } catch (error) {
            console.error('[ratings.js] Error loading rating summaries:', error);
        }
    }

    function renderRatingCell(bookId, summary) {
        const stars = starString(summary.averageRating);
        const countLabel = summary.reviewCount === 1 ? '1 review' : `${summary.reviewCount} reviews`;
        return `
            <button type="button" class="rating-cell-btn" onclick="RatingsModule.openModal(${bookId})">
                <span class="rating-stars" aria-hidden="true">${stars}</span>
                <span class="rating-meta">${summary.reviewCount ? `${summary.averageRating} (${countLabel})` : 'No ratings yet'}</span>
            </button>
        `;
    }

    function starString(average) {
        const rounded = Math.round(average);
        const full = '★'.repeat(rounded);
        const empty = '☆'.repeat(5 - rounded);
        return full + empty;
    }

    // ---------------------------------------------------------------
    // Review modal: view all reviews + submit / update / delete own rating
    // ---------------------------------------------------------------
    function ensureModal() {
        let modal = document.getElementById('rating-modal');
        if (modal) return modal;

        modal = document.createElement('div');
        modal.id = 'rating-modal';
        modal.className = 'rating-modal-overlay';
        modal.innerHTML = `
            <div class="rating-modal">
                <button type="button" class="rating-modal-close" aria-label="Close">&times;</button>
                <h3 id="rating-modal-title">Book Ratings</h3>
                <div id="rating-modal-summary" class="rating-modal-summary"></div>
                <div id="rating-modal-form-wrap"></div>
                <div id="rating-modal-list" class="rating-modal-list"></div>
            </div>
        `;
        document.body.appendChild(modal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        modal.querySelector('.rating-modal-close').addEventListener('click', closeModal);

        return modal;
    }

    function closeModal() {
        const modal = document.getElementById('rating-modal');
        if (modal) modal.classList.remove('active');
    }

    async function openModal(bookId) {
        const modal = ensureModal();
        modal.classList.add('active');
        modal.dataset.bookId = bookId;

        document.getElementById('rating-modal-summary').innerHTML = '<p class="rating-loading">Loading reviews…</p>';
        document.getElementById('rating-modal-form-wrap').innerHTML = '';
        document.getElementById('rating-modal-list').innerHTML = '';

        try {
            const [bookData, myRating] = await Promise.all([
                fetchBookRatings(bookId),
                (typeof currentUser !== 'undefined' && currentUser && currentUser.role === 'member')
                    ? fetchMyRating(bookId)
                    : Promise.resolve(null)
            ]);

            renderModalSummary(bookData);
            renderModalForm(bookId, myRating);
            renderModalList(bookData.ratings, bookId);
        } catch (error) {
            console.error('[ratings.js] Error opening rating modal:', error);
            document.getElementById('rating-modal-summary').innerHTML = '<p>Failed to load reviews.</p>';
        }
    }

    async function fetchBookRatings(bookId) {
        const response = await fetch(`/api/ratings/book/${bookId}`);
        if (!response.ok) throw new Error('Failed to fetch ratings');
        return response.json();
    }

    async function fetchMyRating(bookId) {
        try {
            const response = await fetch(`/api/ratings/book/${bookId}/mine`);
            if (!response.ok) return null;
            return response.json();
        } catch (e) {
            return null;
        }
    }

    function renderModalSummary(bookData) {
        const title = document.getElementById('rating-modal-title');
        title.textContent = 'Book Ratings';

        const summaryEl = document.getElementById('rating-modal-summary');
        summaryEl.innerHTML = `
            <span class="rating-stars rating-stars-large">${starString(bookData.averageRating)}</span>
            <span class="rating-average">${bookData.averageRating || 0}</span>
            <span class="rating-count">(${bookData.reviewCount} review${bookData.reviewCount === 1 ? '' : 's'})</span>
        `;
    }

    function renderModalForm(bookId, myRating) {
        const wrap = document.getElementById('rating-modal-form-wrap');

        // Only members can submit ratings
        if (typeof currentUser === 'undefined' || !currentUser || currentUser.role !== 'member') {
            wrap.innerHTML = '';
            return;
        }

        const selected = myRating ? myRating.rating : 0;
        const reviewText = myRating ? (myRating.review || '') : '';

        wrap.innerHTML = `
            <form id="rating-submit-form" class="rating-form">
                <label class="rating-form-label">${myRating ? 'Update your rating' : 'Rate this book'}</label>
                <div class="rating-star-picker" id="rating-star-picker">
                    ${[1, 2, 3, 4, 5].map(n => `
                        <span class="rating-star-choice ${n <= selected ? 'selected' : ''}" data-value="${n}">★</span>
                    `).join('')}
                </div>
                <textarea id="rating-review-text" class="form-control" rows="3"
                    placeholder="Write a short review (optional)">${escapeHtml(reviewText)}</textarea>
                <div class="rating-form-actions">
                    <button type="submit" class="btn btn-primary">${myRating ? 'Update Rating' : 'Submit Rating'}</button>
                    ${myRating ? `<button type="button" id="rating-delete-btn" class="btn action-btn delete-btn">Delete</button>` : ''}
                </div>
            </form>
        `;

        let currentSelection = selected;
        const stars = wrap.querySelectorAll('.rating-star-choice');
        stars.forEach(star => {
            star.addEventListener('mouseenter', () => highlightStars(stars, star.dataset.value));
            star.addEventListener('mouseleave', () => highlightStars(stars, currentSelection));
            star.addEventListener('click', () => {
                currentSelection = star.dataset.value;
                highlightStars(stars, currentSelection);
            });
        });

        wrap.querySelector('#rating-submit-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            if (!currentSelection || currentSelection == 0) {
                showToast('Please select a star rating first.', 'warning');
                return;
            }
            await submitRating(bookId, currentSelection, document.getElementById('rating-review-text').value);
        });

        const deleteBtn = wrap.querySelector('#rating-delete-btn');
        if (deleteBtn && myRating) {
            deleteBtn.addEventListener('click', () => deleteRatingEntry(myRating.id, bookId));
        }
    }

    function highlightStars(stars, value) {
        stars.forEach(star => {
            star.classList.toggle('selected', Number(star.dataset.value) <= Number(value));
        });
    }

    function renderModalList(ratings, bookId) {
        const listEl = document.getElementById('rating-modal-list');
        if (!ratings || ratings.length === 0) {
            listEl.innerHTML = '<p class="rating-empty">No reviews yet. Be the first to rate this book!</p>';
            return;
        }

        const isAdmin = typeof currentUser !== 'undefined' && currentUser && currentUser.role === 'admin';

        listEl.innerHTML = ratings.map(r => `
            <div class="rating-review-item">
                <div class="rating-review-header">
                    <span class="rating-review-name">${escapeHtml(r.member_name)}</span>
                    <span class="rating-stars">${starString(r.rating)}</span>
                    <span class="rating-review-date">${new Date(r.created_at).toLocaleDateString()}</span>
                    ${isAdmin ? `<button type="button" class="rating-review-delete" data-id="${r.id}" title="Delete review">&times;</button>` : ''}
                </div>
                ${r.review ? `<p class="rating-review-text">${escapeHtml(r.review)}</p>` : ''}
            </div>
        `).join('');

        if (isAdmin) {
            listEl.querySelectorAll('.rating-review-delete').forEach(btn => {
                btn.addEventListener('click', () => deleteRatingEntry(btn.dataset.id, bookId));
            });
        }
    }

    async function submitRating(bookId, ratingValue, reviewText) {
        try {
            const response = await fetchWithLoading(`/api/ratings/book/${bookId}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ rating: ratingValue, review: reviewText.trim() })
            });

            if (response.ok) {
                showToast('Thanks for rating this book!', 'success');
                await openModal(bookId); // refresh modal content
                loadRatingSummaries([bookId]); // refresh the table cell
            } else {
                const error = await response.json();
                showToast(error.error || 'Failed to submit rating.', 'error');
            }
        } catch (error) {
            console.error('[ratings.js] Error submitting rating:', error);
            showToast('An unexpected error occurred while submitting your rating.', 'error');
        }
    }

    async function deleteRatingEntry(ratingId, bookId) {
        if (!confirm('Are you sure you want to delete this rating?')) return;

        try {
            const response = await fetchWithLoading(`/api/ratings/${ratingId}`, { method: 'DELETE' });
            if (response.ok) {
                showToast('Rating deleted.', 'success');
                await openModal(bookId); // refresh modal content
                loadRatingSummaries([bookId]); // refresh the table cell
            } else {
                const error = await response.json().catch(() => ({}));
                showToast(error.error || 'Failed to delete rating.', 'error');
            }
        } catch (error) {
            console.error('[ratings.js] Error deleting rating:', error);
            showToast('An unexpected error occurred while deleting the rating.', 'error');
        }
    }

    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str || '';
        return div.innerHTML;
    }

    // Expose a small public API for the inline onclick handler in renderRatingCell()
    window.RatingsModule = { openModal };
})();
