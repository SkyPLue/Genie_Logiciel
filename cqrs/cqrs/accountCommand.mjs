import { Account } from "./account.mjs";
import { accountCommandDAO } from "./accountCommandDAO.mjs";
export const accountCommand = {
    saveAccount(id, lastName, firstName) {
        let acc = accountCommandDAO.restore(id)
        acc.firstName = firstName;
        acc.lastName = lastName;
        return accountCommandDAO.updateAccount(acc);
      },
    addAccount(lastName, firstName) {
        accountCommandDAO.insertAccount(new Account(null, lastName, firstName));
        return new Account(null, lastName, firstName);
    },
};
