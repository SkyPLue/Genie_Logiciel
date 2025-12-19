const bankDAO = require('./bankDAO');
const bankTransfer = require('./bankTransfer')

const bank = {
    getBalance(accountID) {
        return bankDAO.retrieveBalance(accountID);
    },

    transferMoney(accountID, amount) {
        return bankTransfer.transfer(accountID, amount)
    }
};
module.exports = bank;