const passwordValidator = require('./passwordValidator');

test('password length < 8 ', () => {
  expect(passwordValidator("a234567")).toBe(false);
});

test('password length >= 8 ', () => {
  expect(passwordValidator("a2345678")).toBe(true);
});

test('password without number ', () => {
  expect(passwordValidator("Bonjour!")).toBe(false);
});

test('password without letter ', () => {
  expect(passwordValidator("12345678")).toBe(false);
});