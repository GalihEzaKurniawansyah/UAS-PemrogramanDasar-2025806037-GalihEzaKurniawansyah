// --- Global State ---
let currentUser = null;

// =========================================================
// --- Toast Notifications ---
// =========================================================
function ensureToastContainer() {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    return container;
}

function showToast(message, type = 'info', duration = 3500) {
    const container = ensureToastContainer();
    const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${icons[type] || icons.info}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('toast-hide');
        toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }, duration);
}

// =========================================================
// --- Loading Spinner ---
// =========================================================
function ensureLoadingOverlay() {
    let overlay = document.getElementById('loading-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'loading-overlay';
        overlay.innerHTML = '<div class="spinner"></div>';
        document.body.appendChild(overlay);
    }
    return overlay;
}

let activeRequestCount = 0;
function showLoading() {
    activeRequestCount++;
    ensureLoadingOverlay().classList.add('active');
}
function hideLoading() {
    activeRequestCount = Math.max(0, activeRequestCount - 1);
    if (activeRequestCount === 0) {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) overlay.classList.remove('active');
    }
}

// Wrapper around fetch that automatically toggles the loading spinner
async function fetchWithLoading(url, options) {
    showLoading();
    try {
        return await fetch(url, options);
    } finally {
        hideLoading();
    }
}

// =========================================================
// --- Dark Mode ---
// =========================================================
function initDarkMode() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);

    const header = document.querySelector('.header-content');
    if (header && !document.getElementById('dark-mode-toggle')) {
        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'dark-mode-toggle';
        toggleBtn.type = 'button';
        toggleBtn.title = 'Toggle dark mode';
        toggleBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
        toggleBtn.addEventListener('click', toggleDarkMode);
        header.appendChild(toggleBtn);
    }
}

function toggleDarkMode() {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    const toggleBtn = document.getElementById('dark-mode-toggle');
    if (toggleBtn) toggleBtn.textContent = newTheme === 'dark' ? '☀️' : '🌙';
}

// =========================================================
// --- CSV Export ---
// =========================================================
function exportToCSV(filename, headers, rows) {
    if (!rows || rows.length === 0) {
        showToast('No data available to export.', 'warning');
        return;
    }

    const escapeCell = (value) => {
        const str = String(value === null || value === undefined ? '' : value);
        if (str.includes(',') || str.includes('"') || str.includes('\n')) {
            return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
    };

    const csvLines = [headers.map(escapeCell).join(',')];
    rows.forEach(row => {
        csvLines.push(row.map(escapeCell).join(','));
    });

    const csvContent = csvLines.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
    showToast('CSV exported successfully!', 'success');
}

// Store a toast message to be shown right after a redirect/reload happens
function flashToast(message, type) {
    sessionStorage.setItem('flashToast', JSON.stringify({ message, type }));
}

function showFlashToastIfAny() {
    const raw = sessionStorage.getItem('flashToast');
    if (raw) {
        sessionStorage.removeItem('flashToast');
        try {
            const { message, type } = JSON.parse(raw);
            showToast(message, type);
        } catch (e) { /* ignore malformed flash toast */ }
    }
}

// Simple debounce helper for search inputs
function debounce(fn, delay = 400) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

document.addEventListener('DOMContentLoaded', async () => {
    const currentPage = window.location.pathname.split('/').pop();

    // Initialize dark mode toggle on every page
    initDarkMode();

    // Show any success/error message left over from a previous action (e.g. after a redirect)
    showFlashToastIfAny();

    // --- Authentication Check ---
    await checkAuthStatus(currentPage);

    // If on login page, setup login form handler and stop further execution
    if (currentPage === 'login.html') {
        setupLoginForm();
        return;
    }

    // If not authenticated and not on login page, redirect is handled in checkAuthStatus
    if (!currentUser) {
        return;
    }

    // --- Update UI based on user role ---
    updateUIForUser();

    // --- Logout Handler ---
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        // Use direct onclick assignment for debugging
        logoutBtn.onclick = handleLogout;
    }

    // --- Pagination & Filter State ---
    let currentPageNum = 1;
    let currentLimit = 10;
    let totalPages = 1;
    let currentSearch = '';
    let currentCategory = '';
    let currentStatus = '';

    // --- Pagination Controls (Common Logic) ---
    function setupPaginationControls(fetchFunction, entityName) {
        const prevBtn = document.getElementById(`${entityName}-prev-btn`);
        const nextBtn = document.getElementById(`${entityName}-next-btn`);

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (currentPageNum > 1) {
                    currentPageNum--;
                    fetchFunction(currentPageNum, currentLimit);
                }
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (currentPageNum < totalPages) {
                    currentPageNum++;
                    fetchFunction(currentPageNum, currentLimit);
                }
            });
        }
    }

    function updatePaginationControls(paginationInfo, entityName) {
        currentPageNum = paginationInfo.page;
        totalPages = paginationInfo.totalPages;

        const prevBtn = document.getElementById(`${entityName}-prev-btn`);
        const nextBtn = document.getElementById(`${entityName}-next-btn`);
        const pageInfo = document.getElementById(`${entityName}-page-info`);

        if (prevBtn && nextBtn && pageInfo) {
            prevBtn.disabled = currentPageNum === 1;
            nextBtn.disabled = currentPageNum === totalPages || totalPages === 0;
            pageInfo.textContent = `Page ${currentPageNum} of ${totalPages || 1}`;
        }
    }

    // --- Dashboard Statistics (index.html) ---
    if (currentPage === '' || currentPage === 'index.html') {
        loadDashboardStats();
    }

    // --- Book List Page (books.html) ---
    if (currentPage === 'books.html') {
        const bookList = document.getElementById('book-list');
        if (bookList) {
            fetchBooks(currentPageNum, currentLimit);
            setupPaginationControls(fetchBooks, 'book');
            loadBookCategories();

            const searchInput = document.getElementById('book-search');
            if (searchInput) {
                searchInput.addEventListener('input', debounce(() => {
                    currentSearch = searchInput.value.trim();
                    currentPageNum = 1;
                    fetchBooks(currentPageNum, currentLimit);
                }));
            }

            const categoryFilter = document.getElementById('book-category-filter');
            if (categoryFilter) {
                categoryFilter.addEventListener('change', () => {
                    currentCategory = categoryFilter.value;
                    currentPageNum = 1;
                    fetchBooks(currentPageNum, currentLimit);
                });
            }

            const exportBtn = document.getElementById('book-export-btn');
            if (exportBtn) {
                exportBtn.addEventListener('click', exportBooksToCSV);
            }
        }
    }

    // --- Add/Edit Book Page (add-book.html) ---
    if (currentPage === 'add-book.html') {
        const bookForm = document.getElementById('add-book-form');
        // const bookCancelBtn = document.getElementById('book-cancel-btn'); // Unused
        const urlParams = new URLSearchParams(window.location.search);
        const bookId = urlParams.get('id');

        if (bookId) {
            // Editing existing book
            document.querySelector('h1').textContent = 'Edit Book';
            document.getElementById('book-submit-btn').textContent = 'Update Book';
            fetchBookForEdit(bookId);
        }

        if (bookForm) {
            bookForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const id = document.getElementById('book-id').value;
                const formData = new FormData(bookForm); // Use FormData for file upload

                if (id) {
                    await updateBook(id, formData);
                } else {
                    await createBook(formData);
                }
            });
        }

        // Image preview
        const imageInput = document.getElementById('image');
        const imagePreview = document.getElementById('image-preview');
        if (imageInput && imagePreview) {
            imageInput.addEventListener('change', () => {
                const file = imageInput.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        imagePreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                    };
                    reader.readAsDataURL(file);
                } else {
                    imagePreview.innerHTML = '';
                }
            });
        }
    }


    // --- Member List Page (members.html) ---
    if (currentPage === 'members.html') {
        const memberList = document.getElementById('member-list');
        if (memberList) {
            fetchMembers(currentPageNum, currentLimit);
            setupPaginationControls(fetchMembers, 'member');

            const searchInput = document.getElementById('member-search');
            if (searchInput) {
                searchInput.addEventListener('input', debounce(() => {
                    currentSearch = searchInput.value.trim();
                    currentPageNum = 1;
                    fetchMembers(currentPageNum, currentLimit);
                }));
            }

            const exportBtn = document.getElementById('member-export-btn');
            if (exportBtn) {
                exportBtn.addEventListener('click', exportMembersToCSV);
            }
        }
    }

    // --- Add/Edit Member Page (add-member.html) ---
    if (currentPage === 'add-member.html') {
        const memberForm = document.getElementById('add-member-form');
        const memberCancelBtn = document.getElementById('member-cancel-btn');
        const urlParams = new URLSearchParams(window.location.search);
        const memberId = urlParams.get('id');

        if (memberId) {
            // Editing existing member
            document.querySelector('h1').textContent = 'Edit Member';
            document.getElementById('member-submit-btn').textContent = 'Update Member';
            fetchMemberForEdit(memberId);
        }

        if (memberForm) {
            memberForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const id = document.getElementById('member-id').value;
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const phone = document.getElementById('phone').value;
                const memberData = { name, email, phone };

                if (id) {
                    await updateMember(id, memberData);
                } else {
                    await createMember(memberData);
                }
            });
        }
        if (memberCancelBtn) {
             memberCancelBtn.style.display = 'inline-block';
        }
    }

    // --- Borrowing Section (borrowings.html) ---
    if (currentPage === 'borrowings.html') {
        const borrowingList = document.getElementById('borrowing-list');
        if (borrowingList) {
            fetchBorrowings(currentPageNum, currentLimit);
            setupPaginationControls(fetchBorrowings, 'borrowing');

            const searchInput = document.getElementById('borrowing-search');
            if (searchInput) {
                searchInput.addEventListener('input', debounce(() => {
                    currentSearch = searchInput.value.trim();
                    currentPageNum = 1;
                    fetchBorrowings(currentPageNum, currentLimit);
                }));
            }

            const statusFilter = document.getElementById('borrowing-status-filter');
            if (statusFilter) {
                statusFilter.addEventListener('change', () => {
                    currentStatus = statusFilter.value;
                    currentPageNum = 1;
                    fetchBorrowings(currentPageNum, currentLimit);
                });
            }

            const exportBtn = document.getElementById('borrowing-export-btn');
            if (exportBtn) {
                exportBtn.addEventListener('click', exportBorrowingsToCSV);
            }
        }
    }

    // --- Borrow Book Page (borrow.html) ---
    if (currentPage === 'borrow.html') {
        const borrowForm = document.getElementById('borrow-form');
        fetchMembersForSelect();
        fetchBooksForSelect();

        if (borrowForm) {
            borrowForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const memberId = document.getElementById('member-select').value;
                const bookId = document.getElementById('book-select').value;
                
                if (!memberId || !bookId) {
                    showToast('Please select both a member and a book.', 'warning');
                    return;
                }

                // Minta input durasi dari admin
                const durationStr = prompt('Enter borrowing duration in days:', '7');
                if (durationStr === null) return; // User cancel
                const duration = parseInt(durationStr, 10);

                if (isNaN(duration) || duration <= 0) {
                    showToast('Please enter a valid positive integer for duration.', 'warning');
                    return;
                }

                const borrowingData = { member_id: memberId, book_id: bookId, duration: duration };
                await createBorrowing(borrowingData);
            });
        }
    }

    // --- Book Functions ---
    async function fetchBooks(page = 1, limit = 10) {
        try {
            const params = new URLSearchParams({ page, limit });
            if (currentSearch) params.set('search', currentSearch);
            if (currentCategory) params.set('category', currentCategory);
            const url = `/api/books?${params.toString()}`;
            console.log('Fetching books from URL:', url);
            const response = await fetchWithLoading(url);

            if (response.status === 401) {
                window.location.href = 'login.html';
                return;
            }

            const { data, pagination } = await response.json();
            displayBooks(data);
            updatePaginationControls(pagination, 'book');
        } catch (error) {
            console.error('Error fetching books:', error);
            showToast('Failed to load books.', 'error');
        }
    }

    async function loadBookCategories() {
        const categoryFilter = document.getElementById('book-category-filter');
        if (!categoryFilter) return;
        try {
            const response = await fetch('/api/books/meta/categories');
            const categories = await response.json();
            categories.forEach(cat => {
                const option = document.createElement('option');
                option.value = cat;
                option.textContent = cat;
                categoryFilter.appendChild(option);
            });
        } catch (error) {
            console.error('Error loading categories:', error);
        }
    }

    async function exportBooksToCSV() {
        try {
            const params = new URLSearchParams({ limit: 10000 });
            if (currentSearch) params.set('search', currentSearch);
            if (currentCategory) params.set('category', currentCategory);
            const response = await fetchWithLoading(`/api/books?${params.toString()}`);
            const { data } = await response.json();
            const headers = ['ID', 'Title', 'Author', 'Category', 'Description', 'Stock'];
            const rows = data.map(b => [b.id, b.title, b.author, b.category || '', b.description || '', b.stock]);
            exportToCSV('books.csv', headers, rows);
        } catch (error) {
            console.error('Error exporting books:', error);
            showToast('Failed to export books.', 'error');
        }
    }

    function displayBooks(books) {
        const bookList = document.getElementById('book-list');
        if (!bookList) return;

        bookList.innerHTML = '';
        books.forEach(book => {
            const row = document.createElement('tr');
            const imageCell = book.image_path ? `<img src="${book.image_path}" alt="${book.title}" class="book-thumb">` : '<span class="no-image-label">No Image</span>';

            let actionButtons = '';
            if (currentUser && currentUser.role === 'admin') {
                actionButtons = `
                    <button class="btn action-btn edit-btn" onclick="editBook(${book.id})">Edit</button>
                    <button class="btn action-btn delete-btn" onclick="deleteBook(${book.id})">Delete</button>
                `;
            } else if (currentUser && currentUser.role === 'member') {
                // Tombol Request untuk member
                if (book.stock > 0) {
                    actionButtons = `
                        <button class="btn action-btn request-btn" onclick="requestBorrow(${book.id})">Request Borrow</button>
                    `;
                } else {
                     actionButtons = `<span class="out-of-stock-label">Out of Stock</span>`;
                }
            }

            row.innerHTML = `
                <td>${book.id}</td>
                <td>${imageCell}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.category || '-'}</td>
                <td>${book.description || '-'}</td>
                <td>${book.stock}</td>
                <td class="rating-cell" data-book-id="${book.id}"><span class="rating-loading">…</span></td>
                <td>${actionButtons}</td>
            `;
            bookList.appendChild(row);
        });

        // Let separate modules (e.g. public/js/ratings.js) know new rows are ready
        document.dispatchEvent(new CustomEvent('books:rendered', { detail: { books } }));
    }

    async function createBook(formData) {
        try {
            const response = await fetch('/api/books', {
                method: 'POST',
                // Don't set Content-Type header for FormData, browser does it automatically
                body: formData
            });
            if (response.ok) {
                flashToast('Book created successfully!', 'success');
                window.location.href = 'books.html'; // Redirect to book list
            } else {
                const error = await response.json();
                console.error('Error creating book:', error);
                showToast(error.error || 'Error creating book.', 'error');
            }
        } catch (error) {
            console.error('Error creating book:', error);
            showToast('An unexpected error occurred while creating the book.', 'error');
        }
    }

    async function updateBook(id, formData) {
        try {
            const response = await fetch(`/api/books/${id}`, {
                method: 'PUT',
                // Don't set Content-Type header for FormData
                body: formData
            });
            if (response.ok) {
                flashToast('Book updated successfully!', 'success');
                window.location.href = 'books.html'; // Redirect to book list
            } else {
                const error = await response.json();
                console.error('Error updating book:', error);
                showToast(error.error || 'Error updating book.', 'error');
            }
        } catch (error) {
            console.error('Error updating book:', error);
            showToast('An unexpected error occurred while updating the book.', 'error');
        }
    }

    async function fetchBookForEdit(id) {
        try {
            const response = await fetch(`/api/books/${id}`);
            const book = await response.json();

            document.getElementById('book-id').value = book.id;
            document.getElementById('title').value = book.title;
            document.getElementById('author').value = book.author;
            document.getElementById('category').value = book.category || '';
            document.getElementById('description').value = book.description || '';
            document.getElementById('stock').value = book.stock;

            // Show existing image preview if available
            const imagePreview = document.getElementById('image-preview');
            if (book.image_path && imagePreview) {
                imagePreview.innerHTML = `<img src="${book.image_path}" alt="Current Cover"><p class="current-cover-caption">Current Cover</p>`;
            }

        } catch (error) {
            console.error('Error fetching book for edit:', error);
        }
    }

    // --- Member Functions ---
    async function fetchMembers(page = 1, limit = 10) {
        try {
            const params = new URLSearchParams({ page, limit });
            if (currentSearch) params.set('search', currentSearch);
            const url = `/api/members?${params.toString()}`;
            console.log('Fetching members from URL:', url);
            const response = await fetchWithLoading(url);

            if (response.status === 401 || response.status === 403) {
                window.location.href = 'login.html';
                return;
            }

            const { data, pagination } = await response.json();
            displayMembers(data);
            updatePaginationControls(pagination, 'member');
        } catch (error) {
            console.error('Error fetching members:', error);
            showToast('Failed to load members.', 'error');
        }
    }

    async function exportMembersToCSV() {
        try {
            const params = new URLSearchParams({ limit: 10000 });
            if (currentSearch) params.set('search', currentSearch);
            const response = await fetchWithLoading(`/api/members?${params.toString()}`);
            const { data } = await response.json();
            const headers = ['ID', 'Name', 'Email', 'Phone'];
            const rows = data.map(m => [m.id, m.name, m.email, m.phone]);
            exportToCSV('members.csv', headers, rows);
        } catch (error) {
            console.error('Error exporting members:', error);
            showToast('Failed to export members.', 'error');
        }
    }

    function displayMembers(members) {
        const memberList = document.getElementById('member-list');
        if (!memberList) return;

        memberList.innerHTML = '';
        members.forEach(member => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${member.id}</td>
                <td>${member.name}</td>
                <td>${member.email}</td>
                <td>${member.phone}</td>
                <td>
                    <button class="btn action-btn edit-btn" onclick="editMember(${member.id})">Edit</button>
                    <button class="btn action-btn delete-btn" onclick="deleteMember(${member.id})">Delete</button>
                </td>
            `;
            memberList.appendChild(row);
        });
    }

    async function createMember(memberData) {
        try {
            const response = await fetch('/api/members', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(memberData)
            });
            if (response.ok) {
                flashToast('Member created successfully!', 'success');
                window.location.href = 'members.html'; // Redirect to member list
            } else {
                const error = await response.json();
                console.error('Error creating member:', error);
                showToast(error.error || 'Error creating member.', 'error');
            }
        } catch (error) {
            console.error('Error creating member:', error);
            showToast('An unexpected error occurred while creating the member.', 'error');
        }
    }

    async function updateMember(id, memberData) {
        try {
            const response = await fetch(`/api/members/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(memberData)
            });
            if (response.ok) {
                flashToast('Member updated successfully!', 'success');
                window.location.href = 'members.html'; // Redirect to member list
            } else {
                const error = await response.json();
                console.error('Error updating member:', error);
                showToast(error.error || 'Error updating member.', 'error');
            }
        } catch (error) {
            console.error('Error updating member:', error);
            showToast('An unexpected error occurred while updating the member.', 'error');
        }
    }

    async function fetchMemberForEdit(id) {
        try {
            const response = await fetch(`/api/members/${id}`);
            const member = await response.json();

            document.getElementById('member-id').value = member.id;
            document.getElementById('name').value = member.name;
            document.getElementById('email').value = member.email;
            document.getElementById('phone').value = member.phone;
        } catch (error) {
            console.error('Error fetching member for edit:', error);
        }
    }

    // --- Borrowing Functions ---
    async function fetchBorrowings(page = 1, limit = 10) {
        try {
            const params = new URLSearchParams({ page, limit });
            if (currentSearch) params.set('search', currentSearch);
            if (currentStatus) params.set('status', currentStatus);
            const url = `/api/borrowings?${params.toString()}`;
            console.log('Fetching borrowings from URL:', url);
            const response = await fetchWithLoading(url);

            if (response.status === 401) {
                window.location.href = 'login.html';
                return;
            }

            const { data, pagination } = await response.json();
            displayBorrowings(data);
            updatePaginationControls(pagination, 'borrowing');
        } catch (error) {
            console.error('Error fetching borrowings:', error);
            showToast('Failed to load borrowings.', 'error');
        }
    }

    async function exportBorrowingsToCSV() {
        try {
            const params = new URLSearchParams({ limit: 10000 });
            if (currentSearch) params.set('search', currentSearch);
            if (currentStatus) params.set('status', currentStatus);
            const response = await fetchWithLoading(`/api/borrowings?${params.toString()}`);
            const { data } = await response.json();
            const headers = ['ID', 'Book Title', 'Member Name', 'Borrow Date', 'Return Date', 'Status', 'Duration (days)'];
            const rows = data.map(b => [
                b.id,
                b.book_title,
                b.member_name,
                b.borrow_date ? new Date(b.borrow_date).toLocaleDateString() : '',
                b.return_date ? new Date(b.return_date).toLocaleDateString() : '',
                b.status,
                b.duration_days || ''
            ]);
            exportToCSV('borrowings.csv', headers, rows);
        } catch (error) {
            console.error('Error exporting borrowings:', error);
            showToast('Failed to export borrowings.', 'error');
        }
    }

    function displayBorrowings(borrowings) {
        const borrowingList = document.getElementById('borrowing-list');
        if (!borrowingList) return;

        borrowingList.innerHTML = '';
        const today = new Date();
        // Set waktu hari ini ke 00:00:00 agar perbandingan tanggal akurat
        today.setHours(0, 0, 0, 0);

        borrowings.forEach(borrowing => {
            // Format dates to be more readable
            const borrowDate = borrowing.borrow_date ? new Date(borrowing.borrow_date).toLocaleDateString() : '-';
            const returnDateObj = borrowing.return_date ? new Date(borrowing.return_date) : null;
            const returnDateStr = returnDateObj ? returnDateObj.toLocaleDateString() : '-';
            
            // Tampilkan durasi yang diminta jika masih 'requested', atau durasi peminjaman aktual jika sudah 'borrowed'/'returned'
            const duration = borrowing.duration_days !== null ? `${borrowing.duration_days} days` : '-';

            // Status Badge & Action Button
            let statusBadge;
            let actionButton = '-';
            let isOverdue = false;

            if (borrowing.status === 'requested') {
                statusBadge = '<span class="status-badge status-requested">Requested</span>';
                if (currentUser && currentUser.role === 'admin') {
                    // Tombol Accept dan Reject untuk admin
                    actionButton = `
                        <button class="btn action-btn accept-btn" onclick="acceptBorrowing(${borrowing.id})">Accept</button>
                        <button class="btn action-btn reject-btn" onclick="rejectBorrowing(${borrowing.id})">Reject</button>
                    `;
                }
            } else if (borrowing.status === 'borrowed') {
                statusBadge = '<span class="status-badge status-borrowed">Borrowed</span>';
                
                // Cek keterlambatan
                if (returnDateObj && returnDateObj < today) {
                    isOverdue = true;
                    statusBadge += ' <span class="status-badge status-overdue">Overdue</span>';
                }

                if (currentUser && currentUser.role === 'admin') {
                    // Tombol Return Book untuk admin
                    actionButton = `<button class="btn action-btn return-btn" onclick="returnBook(${borrowing.id})">Return Book</button>`;
                }
            } else if (borrowing.status === 'returned') {
                statusBadge = '<span class="status-badge status-returned">Returned</span>';
            } else if (borrowing.status === 'rejected') {
                statusBadge = '<span class="status-badge status-rejected">Rejected</span>';
            }

            const row = document.createElement('tr');
            if (isOverdue) {
                row.style.backgroundColor = '#fff0f0'; // Beri warna latar belakang merah muda untuk baris yang terlambat
            }

            row.innerHTML = `
                <td>${borrowing.id}</td>
                <td>${borrowing.book_title}</td>
                <td>${borrowing.member_name}</td>
                <td>${borrowDate}</td>
                <td>${returnDateStr}</td>
                <td>${statusBadge}</td>
                <td>${duration}</td>
                <td>${actionButton}</td>
            `;
            borrowingList.appendChild(row);
        });
    }
});

// --- Global Functions for Borrowing Actions ---
async function acceptBorrowing(id) {
    if (confirm('Are you sure you want to accept this borrowing request?')) {
        try {
            const response = await fetch(`/api/borrowings/${id}/accept`, {
                method: 'PUT'
            });

            if (response.ok) {
                flashToast('Borrowing request accepted.', 'success');
                // Reload borrowing list to reflect changes
                window.location.reload();
            } else {
                const error = await response.json();
                showToast(error.message || 'Error accepting borrowing request.', 'error');
                console.error('Error accepting borrowing:', error);
            }
        } catch (error) {
            console.error('Error accepting borrowing:', error);
            showToast('An unexpected error occurred.', 'error');
        }
    }
}

async function rejectBorrowing(id) {
    if (confirm('Are you sure you want to reject this borrowing request?')) {
        try {
            const response = await fetch(`/api/borrowings/${id}/reject`, {
                method: 'PUT'
            });

            if (response.ok) {
                flashToast('Borrowing request rejected.', 'info');
                // Reload borrowing list to reflect changes
                window.location.reload();
            } else {
                const error = await response.json();
                showToast(error.message || 'Error rejecting borrowing request.', 'error');
                console.error('Error rejecting borrowing:', error);
            }
        } catch (error) {
            console.error('Error rejecting borrowing:', error);
            showToast('An unexpected error occurred.', 'error');
        }
    }
}

async function returnBook(id) {
    if (confirm('Are you sure you want to mark this book as returned?')) {
        try {
            const response = await fetch(`/api/borrowings/${id}/return`, {
                method: 'PUT'
            });

            if (response.ok) {
                flashToast('Book marked as returned.', 'success');
                // Reload borrowing list to reflect changes
                // Since we are in a global function, we can't easily access fetchBorrowings.
                // A simple reload is the easiest way to refresh the data.
                window.location.reload();
            } else {
                const error = await response.json();
                showToast(error.message || 'Error returning book.', 'error');
                console.error('Error returning book:', error);
            }
        } catch (error) {
            console.error('Error returning book:', error);
            showToast('An unexpected error occurred.', 'error');
        }
    }
}

// --- Global Functions for Book Actions ---
async function deleteBook(id) {
    if (confirm('Are you sure you want to delete this book?')) {
        try {
            const response = await fetch(`/api/books/${id}`, { method: 'DELETE' });
            if (response.ok) {
                flashToast('Book deleted successfully.', 'success');
                window.location.reload();
            } else {
                const error = await response.json().catch(() => ({}));
                showToast(error.error || 'Error deleting book.', 'error');
            }
        } catch (error) {
            console.error('Error deleting book:', error);
            showToast('An unexpected error occurred while deleting the book.', 'error');
        }
    }
}

// Function to handle edit button click from book list
function editBook(id) {
    window.location.href = `add-book.html?id=${id}`;
}

async function requestBorrow(bookId) {
    // Ganti confirm dengan prompt untuk meminta durasi peminjaman
    const durationStr = prompt('How many days would you like to borrow this book for? (e.g., 7, 14)', '7');

    if (durationStr === null) {
        // User menekan Cancel
        return;
    }

    const duration = parseInt(durationStr, 10);

    // Validasi input durasi
    if (isNaN(duration) || duration <= 0) {
        showToast('Please enter a valid number of days (positive integer).', 'warning');
        return;
    }

    try {
        // Pastikan currentUser sudah ada sebelum mengirim request
        if (!currentUser || !currentUser.id) {
            showToast('You must be logged in to borrow a book.', 'error');
            return;
        }

        const response = await fetch('/api/borrowings/request', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            // Kirim bookId, memberId, dan duration (durasi yang diminta) di payload
            body: JSON.stringify({ 
                bookId: bookId,
                memberId: currentUser.id,
                duration: duration 
            })
        });

        if (response.ok) {
            showToast('Borrowing request sent successfully! Please wait for admin approval.', 'success');
            // Reload book list to reflect stock change (if any) or just to refresh UI
            window.location.reload();
        } else {
            const error = await response.json();
            showToast(error.message || 'Error requesting book.', 'error');
            console.error('Error requesting book:', error);
        }
    } catch (error) {
        console.error('Error requesting book:', error);
        showToast('An unexpected error occurred.', 'error');
    }
}

// --- Global Functions for Member Actions ---
async function deleteMember(id) {
    if (confirm('Are you sure you want to delete this member?')) {
        try {
            const response = await fetch(`/api/members/${id}`, { method: 'DELETE' });
            if (response.ok) {
                flashToast('Member deleted successfully.', 'success');
                window.location.reload();
            } else {
                const error = await response.json().catch(() => ({}));
                showToast(error.error || 'Error deleting member.', 'error');
            }
        } catch (error) {
            console.error('Error deleting member:', error);
            showToast('An unexpected error occurred while deleting the member.', 'error');
        }
    }
}

// Function to handle edit button click from member list
function editMember(id) {
    window.location.href = `add-member.html?id=${id}`;
}

// --- Dashboard Statistics Function (used on index.html) ---
async function loadDashboardStats() {
    const welcomeSection = document.querySelector('.welcome-section');
    if (!welcomeSection) return;

    // Create (or reuse) the stats grid container, inserted above the welcome text
    let statsGrid = document.getElementById('dashboard-stats-grid');
    if (!statsGrid) {
        statsGrid = document.createElement('div');
        statsGrid.id = 'dashboard-stats-grid';
        statsGrid.className = 'stats-grid';
        welcomeSection.parentElement.insertBefore(statsGrid, welcomeSection);
    }

    try {
        const response = await fetchWithLoading('/api/stats/dashboard');
        if (!response.ok) return;
        const stats = await response.json();

        const cards = [
            { label: 'Total Books', value: stats.totalBooks },
            { label: 'Total Members', value: stats.totalMembers },
            { label: 'Active Borrowings', value: stats.activeBorrowings },
            { label: 'Pending Requests', value: stats.pendingRequests },
            { label: 'Overdue Books', value: stats.overdueBorrowings }
        ];

        statsGrid.innerHTML = cards.map(c => `
            <div class="stat-card">
                <div class="stat-value">${c.value}</div>
                <div class="stat-label">${c.label}</div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading dashboard stats:', error);
    }
}

// --- Global Functions for Dropdowns (used in borrow.html and possibly others) ---
async function fetchMembersForSelect() {
    try {
        // Fetch all members for dropdown (no pagination)
        // Note: The backend controller for getAllMembers now uses pagination by default.
        // To get all members for the dropdown, we need to either:
        // 1. Modify the backend to accept a parameter to disable pagination (e.g. ?all=true)
        // 2. Or, fetch with a very large limit.
        // For now, let's try fetching with a large limit, but a better solution would be to modify the backend.
        const response = await fetch('/api/members?limit=1000');
        const { data: members } = await response.json();
        const memberSelect = document.getElementById('member-select');
        
        if (memberSelect) {
            // Keep the first "Select Member" option and append others
            members.forEach(member => {
                const option = document.createElement('option');
                option.value = member.id;
                option.textContent = `${member.name} (ID: ${member.id})`;
                memberSelect.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Error fetching members for select:', error);
    }
}

async function fetchBooksForSelect() {
    try {
        // Fetch all books for dropdown (no pagination)
        const response = await fetch('/api/books?limit=1000');
        const { data: books } = await response.json();
        const bookSelect = document.getElementById('book-select');
        
        if (bookSelect) {
            // Filter books with stock > 0
            const availableBooks = books.filter(book => book.stock > 0);

            // Keep the first "Select Book" option and append others
            availableBooks.forEach(book => {
                const option = document.createElement('option');
                option.value = book.id;
                option.textContent = `${book.title} (Stock: ${book.stock})`;
                bookSelect.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Error fetching books for select:', error);
    }
}

async function createBorrowing(borrowingData) {
    try {
        const response = await fetch('/api/borrowings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(borrowingData)
        });
        
        if (response.ok) {
            window.location.href = 'borrowings.html'; // Redirect to borrowings list
        } else {
            const error = await response.json();
            showToast(error.message || 'Error creating borrowing record.', 'error');
            console.error('Error creating borrowing:', error);
        }
    } catch (error) {
        console.error('Error creating borrowing:', error);
        showToast('An unexpected error occurred.', 'error');
    }
}

// --- Authentication Functions ---

async function checkAuthStatus(currentPage) {
    try {
        // Jangan cek auth di halaman login untuk menghindari loop redirect jika sesi mati
        if (currentPage === 'login.html') {
            // Tapi jika ternyata sudah login, redirect ke index
            const response = await fetch('/api/auth/me');
            if (response.ok) {
                const data = await response.json();
                currentUser = data.user;
                
                // Redirect based on role
                if (currentUser.role === 'member') {
                    window.location.href = 'books.html';
                } else {
                    window.location.href = 'index.html';
                }
            }
            return;
        }

        const response = await fetch('/api/auth/me');
        if (response.ok) {
            const data = await response.json();
            currentUser = data.user;
        } else {
            window.location.href = 'login.html';
        }
    } catch (error) {
        console.error('Error checking auth status:', error);
        if (currentPage !== 'login.html') {
            window.location.href = 'login.html';
        }
    }
}

function updateUIForUser() {
    if (!currentUser) return;

    // Hide/Show menu items based on role
    const homeMenu = document.querySelector('a[href="index.html"]'); // Link Home di top-nav
    const memberMenuTop = document.querySelector('a[href="members.html"]'); // Link Manage Members di top-nav
    const memberMenuCard = document.querySelector('a.card[href="members.html"]'); // Kartu Manage Members di index.html
    const borrowMenu = document.querySelector('a[href="borrow.html"]'); // Halaman pinjam admin
    const addBookBtn = document.getElementById('add-book-btn');
    const addMemberBtn = document.querySelector('a[href="add-member.html"]'); // Tombol Add New Member di members.html

    if (currentUser.role === 'member') {
        // Sembunyikan Home (jika ada di top-nav)
        if (homeMenu && homeMenu.closest('.top-nav')) {
            homeMenu.style.display = 'none';
        }

        // Sembunyikan Manage Members (top-nav dan card)
        if (memberMenuTop) {
            const li = memberMenuTop.closest('li'); // Untuk index.html
            if (li) li.style.display = 'none';
            else memberMenuTop.style.display = 'none'; // Untuk halaman lain
        }
        if (memberMenuCard) {
            memberMenuCard.closest('li').style.display = 'none';
        }

        // Sembunyikan menu peminjaman admin
        if (borrowMenu) {
             const li = borrowMenu.closest('li');
             if (li) li.style.display = 'none';
             else borrowMenu.style.display = 'none';
        }

        // Sembunyikan tombol Add Book
        if (addBookBtn) addBookBtn.style.display = 'none';

        // Sembunyikan tombol Add Member (jika user entah bagaimana masuk ke members.html)
        if (addMemberBtn) addMemberBtn.style.display = 'none';
    }

    // Show logout button (jika ada)
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        // Di index.html, tombol logout ada dalam <li>. Di halaman lain, ia adalah elemen <a> langsung.
        const liWrapper = logoutBtn.closest('li');
        if (liWrapper) {
            liWrapper.style.display = 'block';
        } else {
            logoutBtn.style.display = 'block';
        }
    }
}

function setupLoginForm() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
}

async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('login-error');

    errorDiv.style.display = 'none';
    errorDiv.textContent = '';

    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (response.ok) {
            // Login successful
            // Dapatkan data user untuk menentukan redirect
            const data = await response.json();
            currentUser = data.user;

            if (currentUser.role === 'member') {
                window.location.href = 'books.html';
            } else {
                window.location.href = 'index.html';
            }
        } else {
            const data = await response.json();
            errorDiv.textContent = data.message || 'Login failed.';
            errorDiv.style.display = 'block';
        }
    } catch (error) {
        console.error('Error during login:', error);
        errorDiv.textContent = 'An unexpected error occurred.';
        errorDiv.style.display = 'block';
    }
}

function handleLogout() {
    // Fire and forget logout request to server (don't await)
    fetch('/api/auth/logout', { method: 'POST' });

    // Immediately clear client side state and redirect
    currentUser = null;
    window.location.href = 'login.html';
}
