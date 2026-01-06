import { ACCOUNT_LIST } from "./database.mjs";

export const accountDAO = {
  insertAccount(account) {
    ACCOUNT_LIST.push(account);
  },
  retrieveAccountList() {
    return ACCOUNT_LIST.map(({id, lastName, firstName}) => ({id, lastName, firstName}));
  },
  updateAccount(account) {
    let acc = ACCOUNT_LIST.find(acc => acc.id === account.id);
    acc.lastName = account.lastName;
    acc.firstName = account.firstName;
    console.log({id: acc.id, lastName: acc.lastName, firstName: acc.firstName});
  },
  retrieveAccount(id) {

  },
};
