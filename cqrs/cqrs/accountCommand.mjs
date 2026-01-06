import { Account } from "./account.mjs";
import { accountCommandDAO } from "./accountCommandDAO.mjs";
import { ACCOUNT_LIST } from "./database.mjs";
export const accountCommand = {
    saveAccount(id, lastName, firstName) {
        let acc = accountCommandDAO.restore(id)
        acc.firstName = firstName;
        acc.lastName = lastName;
        accountCommandDAO.updateAccount(acc);
        accountCommandDAO.updateAccountDAO(acc);
      },
    addAccount(lastName, firstName) {
        let acc = new Account(null, lastName, firstName);
        accountCommandDAO.insertAccount(acc);
        accountCommandDAO.insertAccountDAO({id: acc.id, lastName: acc.lastName, firstName: acc.firstName});
        return acc;
    },
};
