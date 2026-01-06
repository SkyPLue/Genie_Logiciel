import { Account } from "./account.mjs";
import { accountDAO } from "./accountDAO.mjs";

export const accountService = {
  addAccount(lastName, firstName) {
    accountDAO.insertAccount(new Account(null, lastName, firstName));
    return new Account(null, lastName, firstName);
  },
  getAccountList() {
    return accountDAO.retrieveAccountList()
  },
  saveAccount(id, lastName, firstName) {
    let acc = accountDAO.restore(id)
    acc.firstName = firstName;
    acc.lastName = lastName;
    return accountDAO.updateAccount(acc);
  },
  getAccount(id) {
    return accountDAO.retrieveAccount(id);
  },
};
