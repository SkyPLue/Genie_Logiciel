import { ACCOUNT_LIST } from "./database.mjs";

export const accountDAO = {
  insertAccount(account) {
    ACCOUNT_LIST.push(account);
  },
  retrieveAccountList() {
    return ACCOUNT_LIST.map(({id, lastName, firstName}) => ({id, lastName, firstName}));
  },
  updateAccount(account) {
    let findIndex = ACCOUNT_LIST.findIndex(acc => acc.id === account.id);
    ACCOUNT_LIST[findIndex] = account;
    console.log(ACCOUNT_LIST);
  },
  retrieveAccount(id) {
    let acc = ACCOUNT_LIST.find(acc => acc.id === id);
    let name = acc.lastName + " " + acc.firstName;
    return {id: acc.id, name: name, creationDate: acc.creationDate};
  },
  restore(id) {
    let acc = ACCOUNT_LIST.find(acc => acc.id === id);
    return new Account(acc.id, acc.lastName, acc.firstName, acc.creationDate);
  }
};
