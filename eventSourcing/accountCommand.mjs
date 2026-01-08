import { Account } from "./account.mjs";
import { accountCommandDAO } from "./accountCommandDAO.mjs";
import { accountQueryDAO } from "./accountQueryDAO.mjs";
import { ACCOUNT_LIST } from "./database.mjs";
import { eventSourcing } from "../eventSourcing/eventStore.mjs";
import { Event } from "../eventSourcing/event.mjs";

export const accountCommand = {
    saveAccount(id, lastName, firstName) {
        let acc = accountCommandDAO.restore(id)
        acc.firstName = firstName;
        acc.lastName = lastName;
        eventSourcing.addEvent(new Event("AccountUpdated", acc.id, lastName + " " + firstName, new Date()));
        accountCommandDAO.updateAccount(acc);
        accountCommandDAO.updateAccountDAO(acc);
        accountQueryDAO.saveAccountCache(id, lastName + " " + firstName);
      },
    addAccount(lastName, firstName) {
        let acc = new Account(null, lastName, firstName);
        let name = lastName + " " + firstName;
        eventSourcing.addEvent(new Event("AccountCreated", acc.id, name, acc.CreationDate));
        
        /* accountCommandDAO.insertAccount(acc); */
        accountCommandDAO.insertAccountDAO({id: acc.id, lastName: acc.lastName, firstName: acc.firstName});
        accountQueryDAO.insertAccountCache(acc.id, name);
        return acc;
    },
};
