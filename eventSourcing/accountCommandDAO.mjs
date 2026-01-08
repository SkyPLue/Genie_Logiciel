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
        /* listevent.forEach(event => {
            if (event.type === "AccountCreated") {
                let nameParts = event.payload.split(" ");
                account = new Account(event.accountId, nameParts[0], nameParts[1]);
            } else if (event.type === "AccountUpdated") {
                let nameParts = event.payload.split(" ");
                account.lastName = nameParts[0];
                account.firstName = nameParts[1];
            }
        }); */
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
