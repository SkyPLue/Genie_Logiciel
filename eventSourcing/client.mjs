import { accountQuery } from "./accountQuery.mjs";
import { accountCommand } from "./accountCommand.mjs";
import { eventSourcing } from "../eventSourcing/eventStore.mjs";


accountCommand.addAccount("John", "Doe");
let accounts = accountQuery.getAccountList();
console.log(accounts);

accountCommand.saveAccount(accounts[0].id, "Jane", "Doe");
let updatedAccount = accountQuery.getAccount(accounts[0].id);
console.log(updatedAccount);

accountCommand.addAccount("Alice", "Smith");
accounts = accountQuery.getAccountList();
console.log(accounts);  


let eventsByAccountId1 = eventSourcing.getEventsByAccountId(accounts[0].id);
console.log(eventsByAccountId1);

let eventsByAccountId2 = eventSourcing.getEventsByAccountId(accounts[1].id);
console.log(eventsByAccountId2);

let account = accountQuery.getAccount(accounts[0].id);
console.log(account);