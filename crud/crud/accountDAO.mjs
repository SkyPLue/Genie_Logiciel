import { ACCOUNT_LIST } from "./database.mjs";

export const accountDAO = {
  insertAccount(account) {
    ACCOUNT_LIST.push(account);
    console.log("list after insert:", ACCOUNT_LIST);
  },
  retrieveAccountList() {
    
  },
  updateAccount(account) {},
  retrieveAccount(id) {},
};
