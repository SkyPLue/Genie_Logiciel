const passwordValidator = require('./passwordValidator');

test('min password length = 0 ', () => {
  expect(passwordValidator("a234567", 0, 0, 0)).toBe(false);
});

test('password length < 8 ', () => {
  expect(passwordValidator("a234567", 8, 0, 0)).toBe(false);
});

test('password length >= 8 ', () => {
  expect(passwordValidator("a2345678", 8, 0, 0)).toBe(true);
});

test('min number in password = 0 ', () => {
  expect(passwordValidator("Bonjour!", 8, 0, 0)).toBe(true);
});

test('min number in password < 2 ', () => {
  expect(passwordValidator("B1njour!", 8, 2, 0)).toBe(false);
});

test('min number in password > 2 ', () => {
  expect(passwordValidator("B12jour!", 8, 2, 0)).toBe(true);
});

test('min letter in password = 0 ', () => {
  expect(passwordValidator("12345678", 8, 0, 0)).toBe(true);
});

test('min letter in password < 2 ', () => {
  expect(passwordValidator("a2345678", 8, 0, 2)).toBe(false);
});

test('min letter in password > 2 ', () => {
  expect(passwordValidator("12345678", 8, 0, 2)).toBe(true);
});