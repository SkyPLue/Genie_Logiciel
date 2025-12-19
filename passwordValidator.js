function passwordValidator(password) {
    if (password.length < 8) {
        return false
    }

    var regex1 = /[0-9]/;
    if (password.search(regex1) === -1) {
        return false
    }

    var regex2 = /[A-Za-z]/;
    if (password.search(regex2) === -1) {
        return false
    }
    return true
}
module.exports = passwordValidator;