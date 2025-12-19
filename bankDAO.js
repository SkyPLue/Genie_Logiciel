const bankDAO = {
    retrieveBalance(accountID) {
        console.log("Retrieve balance");
        return 1000;
    },

    debitAccount (accountID, amount) {
        console.log("Debit account : ", accountID, amount)
    }
};

module.exports = bankDAO;
