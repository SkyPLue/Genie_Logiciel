const bankDAO = require('./bankDAO');
const bank = require('./bank');

afterEach(() => {
  // restore the spy created with spyOn
  jest.restoreAllMocks();
});

test('Retrieve balance', () => {
    const expextedbalance = 25;
  const spy = jest.spyOn(bankDAO, 'retrieveBalance').mockReturnValue(expextedbalance);

  const balance = bank.getBalance();

  expect(spy).toHaveBeenCalled();
  expect(balance).toBe(expextedbalance);
});

test('passage du accountID ', () => {
  const accountID = 10;
  const spy = jest.spyOn(bankDAO, 'retrieveBalance').mockReturnValue();

  bank.getBalance(accountID);

  expect(spy).toHaveBeenCalledWith(accountID);
});

test('appel de transfer par transferMoney ', () => {
  expect(bank.transferMoney(10, 20)).toBe();
});