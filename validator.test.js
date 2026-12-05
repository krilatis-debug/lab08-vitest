import { describe, it, expect } from 'vitest';
import { validateEmail, validatePhone, validatePassword } from './validator.js';

describe('validateEmail', () => {
  it('приймає коректну адресу електронної пошти', () => {
    expect(validateEmail('student@example.com')).toBe(true);
  });

  it('відхиляє адресу без символу @ або доменної зони', () => {
    expect(validateEmail('student.example.com')).toBe(false);
    expect(validateEmail('a@b')).toBe(false);
  });

  it('відхиляє порожній рядок і нерядкові значення', () => {
    expect(validateEmail('')).toBe(false);
    expect(validateEmail(null)).toBe(false);
  });
});

describe('validatePhone', () => {
  it('приймає український номер у форматі +380XXXXXXXXX та з пробілами/дужками', () => {
    expect(validatePhone('+380671234567')).toBe(true);
    expect(validatePhone('+380 (67) 123-45-67')).toBe(true);
  });

  it('відхиляє номер без коду +380 або з неправильною кількістю цифр', () => {
    expect(validatePhone('0671234567')).toBe(false);
    expect(validatePhone('+38067123')).toBe(false);
  });

  it('відхиляє нерядкові значення', () => {
    expect(validatePhone(380671234567)).toBe(false);
  });
});

describe('validatePassword', () => {
  it('приймає надійний пароль (від 8 символів, велика літера та цифра)', () => {
    expect(validatePassword('StrongPass1')).toBe(true);
  });

  it('відхиляє короткий пароль або пароль без цифри / великої літери', () => {
    expect(validatePassword('Pass1')).toBe(false);
    expect(validatePassword('weakpassword1')).toBe(false);
    expect(validatePassword('WeakPassword')).toBe(false);
  });

  it('кидає TypeError, якщо передано не рядок', () => {
    expect(() => validatePassword(12345678)).toThrow(TypeError);
  });
});