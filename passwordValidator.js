function passwordValidator(password, minLength, minNumber, minLetter) {

    if (minLength === 0) {
        return false
    }

    if (password.length < minLength) {
        return false
    }

    var regex1 = /[0-9]/g;
    if (password.search(regex1) < minNumber) {
        return false
    }

    var regex2 = /[A-Za-z]/g;
    if (password.search(regex2) < minLetter) {
        return false
    }
    return true
}
module.exports = passwordValidator;