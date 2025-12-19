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

test('password with number ', () => {
  expect(passwordValidator("Bonjour!1")).toBe(true);
});

test('password without letter ', () => {
  expect(passwordValidator("111111111")).toBe(false);
});

test('password with letter ', () => {
  expect(passwordValidator("Bonjour!1")).toBe(true);
});