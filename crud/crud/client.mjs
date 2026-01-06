import { accountService } from "./accountService.mjs";

accountService.addAccount("John", "Doe");
let accounts = accountService.getAccountList();
console.log(accounts);
accountService.saveAccount(accounts[0].id, "Jane", "Doe");
let accountDetails = accountService.getAccount(accounts[0].id);
console.log(accountDetails);
