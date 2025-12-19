const bank = require("./bank");

let accountID = 10;

const balance = bank.getBalance(accountID);
console.log(balance)