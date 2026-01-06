import { ACCOUNT_LIST } from "./database.mjs";
import { Account } from "./account.mjs";
import { queryDatabase } from "./queryDatabase.mjs";


export const accountCommandDAO = {
    insertAccount(account) {
        ACCOUNT_LIST.push(account);
      },

    insertAccountDAO(account) {
        queryDatabase.accountSummaryList.push(account);
      },
    
    retrieveAccount(id) {
        let acc = ACCOUNT_LIST.find(acc => acc.id === id);
        let name = acc.lastName + " " + acc.firstName;
        return {id: acc.id, name: name, creationDate: acc.creationDate};
      },

    updateAccount(account) {
        let findIndex = ACCOUNT_LIST.findIndex(acc => acc.id === account.id);
        ACCOUNT_LIST[findIndex] = account;
      },
    
    updateAccountDAO(account) {
        let findIndex = queryDatabase.accountSummaryList.findIndex(acc => acc.id === account.id);
        queryDatabase.accountSummaryList[findIndex] = account;
      },
    
    restore(id) {
        let acc = ACCOUNT_LIST.find(acc => acc.id === id);
        return new Account(acc.id, acc.lastName, acc.firstName, acc.creationDate);
      }
};
