import { ACCOUNT_LIST } from "./database.mjs";
import { Account } from "./account.mjs";
import { queryDatabase } from "./queryDatabase.mjs";
import { eventSourcing } from "./eventStore.mjs";
import { Event } from "./event.mjs";


export const accountCommandDAO = {
    insertAccount(account) {
        ACCOUNT_LIST.push(account);
      },

    insertAccountDAO(account) {
        queryDatabase.accountSummaryList.push(account);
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
        let listevent = eventSourcing.getEventsByAccountId(id);
        return listevent.reduce((acc, event) => {
          if (event.type === "AccountCreated") {
            return new Account(event.accountId, event.payload.lastName, event.payload.firstName);
          } 
          if (event.type === "AccountUpdated") {
            acc.lastName = event.payload.lastName;
            acc.firstName = event.payload.firstName;
            return acc;
          }
        }, null);
      }
};
