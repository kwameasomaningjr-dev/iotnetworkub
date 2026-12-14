/**
 * Shared linear-time input validation helpers and upper-bound length limits.
 * Prevents quadratic ReDoS backtracking and unbounded client state/payloads.
 */

export const FIELD_LIMITS = {
  name: 120,
  email: 254, // RFC 5321 maximum email address length
  phone: 32,
  organization: 160,
  messageMin: 20,
  messageMax: 4000,
};

// Linear-time email pattern: domain labels exclude '.' so quantifiers never overlap.
const LINEAR_EMAIL_REGEX = /^[^\s@]+@(?:[^\s@.]+\.)+[^\s@.]{2,}$/;

export function isValidEmail(raw) {
  const value = String(raw ?? '').trim();
  if (!value || value.length > FIELD_LIMITS.email) {
    return false;
  }
  return LINEAR_EMAIL_REGEX.test(value);
}
