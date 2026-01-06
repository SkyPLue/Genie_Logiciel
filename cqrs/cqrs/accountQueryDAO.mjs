import { ACCOUNT_LIST } from "./database.mjs";

export const accountQueryDAO = {
    retrieveAccount(id) {
        let acc = ACCOUNT_LIST.find(acc => acc.id === id);
        let name = acc.lastName + " " + acc.firstName;
        return {id: acc.id, name: name, creationDate: acc.creationDate};
      },
    retrieveAccountList() {
        return ACCOUNT_LIST.map(({id, lastName, firstName}) => ({id, lastName, firstName}));
      },
};
