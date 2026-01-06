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
    return accountDAO.updateAccount(new Account(id, lastName, firstName));
  },
  getAccount(id) {
    return accountDAO.retrieveAccount(id);
  },
};
