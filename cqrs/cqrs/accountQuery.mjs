export const accountQuery = {
   getAccount(id) {
       return accountDAO.retrieveAccount(id);
     },
    getAccountList() {
        return accountDAO.retrieveAccountList()
    },
};
