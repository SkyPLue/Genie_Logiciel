const bankDAO = require('./bankDAO');
const bankTransfer = require('./bankTransfer');
const transfer = require('./bankTransfer')

const bank = {
    getBalance(accountID) {
        return bankDAO.retrieveBalance(accountID);
    },

    transferMoney(accountID, amount) {
        const transfer =  bankTransfer.transfer(accountID, amount);
        const debit = bankDAO.debitAccount(accountID, amount);
        return transfer, debit;
    }
};
module.exports = bank;