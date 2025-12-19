const bankDAO = require('./bankDAO');
const transfer = require('./bankTransfer')

const bank = {
    getBalance(accountID) {
        return bankDAO.retrieveBalance(accountID);
    },

    transferMoney(accountID, amount) {
        return transfer(accountID, amount)
    }
};
module.exports = bank;