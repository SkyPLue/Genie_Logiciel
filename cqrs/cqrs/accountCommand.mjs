export const accountCommand = {
    saveAccount(id, lastName, firstName) {
        return accountDAO.updateAccount(new Account(id, lastName, firstName));
      },
    addAccount(lastName, firstName) {
        accountDAO.insertAccount(new Account(null, lastName, firstName));
        return new Account(null, lastName, firstName);
    },
};
