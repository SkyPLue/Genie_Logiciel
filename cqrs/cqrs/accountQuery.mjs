import { accountQueryDAO } from "./accountQueryDAO.mjs";

export const accountQuery = {
    getAccount(id) {
       return accountQueryDAO.retrieveAccount(id);
    },
    getAccountList() {
        return accountQueryDAO.retrieveAccountList()
    },
};
