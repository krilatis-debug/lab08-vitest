const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+380\d{9}$/;

export function validateEmail(email) {
  if (typeof email !== 'string') return false;
  return EMAIL_RE.test(email.trim());
}

export function validatePhone(phone) {
  if (typeof phone !== 'string') return false;
  const cleaned = phone.replace(/[\s()-]/g, '');
  return PHONE_RE.test(cleaned);
}

export function validatePassword(password) {
  if (typeof password !== 'string') {
    throw new TypeError('Пароль має бути рядком');
  }
  if (password.length < 8) return false;
  const hasUpper = /[A-ZА-ЯІЇЄҐ]/.test(password);
  const hasDigit = /\d/.test(password);
  return hasUpper && hasDigit;
}