export const accountCommandDAO = {
    insertAccount(account) {
        ACCOUNT_LIST.push(account);
      },

    retrieveAccount(id) {
        let acc = ACCOUNT_LIST.find(acc => acc.id === id);
        let name = acc.lastName + " " + acc.firstName;
        return {id: acc.id, name: name, creationDate: acc.creationDate};
      },
};
