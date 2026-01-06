import { ACCOUNT_LIST } from "./database.mjs";

export const accountDAO = {
  insertAccount(account) {
    ACCOUNT_LIST.push(account);
  },
  retrieveAccountList() {
    console.log(ACCOUNT_LIST.map(({id, lastName, firstName}) => ({id, lastName, firstName})));
  },
  updateAccount(account) {},
  retrieveAccount(id) {},
};
