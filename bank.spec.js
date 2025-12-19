const bankDAO = require('./bankDAO');
const bank = require('./bank');
const bankTransfer = require('./bankTransfer')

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

/* test('appel de transfer par transferMoney ', () => {
  expect(bank.transferMoney(10, 20)).toBe();
}); */

test('appel de transfer par Mock de la transferMoney ', () => {
  const accountID = 10;
  const amount = 20;
  const spy1 = jest.spyOn(bankTransfer, 'transfer').mockReturnValue();
  const spy2 = jest.spyOn(bankDAO, 'debitAccount').mockReturnValue();

  transfer = bank.transferMoney(accountID, amount);
  debit = bank.transferMoney(accountID, amount);

  expect(spy1).toHaveBeenCalledWith(accountID, amount);
  expect(spy2).toHaveBeenCalledWith(accountID, amount);
  expect(transfer).toBe();
  expect(debit).toBe();
});

/* test('appel de debitAccount par transferMoney ', () => {
  expect(bank.transferMoney(10, 20)).toBe();
}); */

