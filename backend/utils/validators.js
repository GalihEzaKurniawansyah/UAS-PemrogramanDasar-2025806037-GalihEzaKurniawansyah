// utils/validators.js
// Small, dependency-free validation helpers shared across controllers.
// Server-side validation is required even when the frontend already
// validates with HTML5 attributes (type="email", required, etc.),
// since API endpoints can be called directly (Postman, curl, other apps)
// and must not trust the client.

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** True if value is a string with at least one non-whitespace character. */
function isNonEmptyString(value) {
    return typeof value === 'string' && value.trim().length > 0;
}

/** True if value looks like a valid, well-formed email address. */
function isValidEmail(value) {
    return isNonEmptyString(value) && EMAIL_REGEX.test(value.trim());
}

/** True if value is (or can be cleanly parsed as) a non-negative integer. */
function isNonNegativeInteger(value) {
    if (value === null || value === undefined || value === '') return false;
    const num = Number(value);
    return Number.isInteger(num) && num >= 0;
}

/** True if value is a phone-ish string: digits, spaces, +, -, ( ) only. */
function isValidPhone(value) {
    return isNonEmptyString(value) && /^[0-9+\-\s()]{6,20}$/.test(value.trim());
}

module.exports = {
    EMAIL_REGEX,
    isNonEmptyString,
    isValidEmail,
    isNonNegativeInteger,
    isValidPhone
};
