import { accountQuery } from "./accountQuery.mjs";
import { accountCommand } from "./accountCommand.mjs";

accountCommand.addAccount("John", "Doe");
let accounts = accountQuery.getAccountList();
console.log(accounts);

accountCommand.saveAccount(accounts[0].id, "Jane", "Doe");
let accountDetails = accountQuery.getAccount(accounts[0].id);
console.log(accountDetails);