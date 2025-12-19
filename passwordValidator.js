function passwordValidator(password, minLength, minNumber, minLetter) {

    if (minLength === 0) {
        return false
    }

    if (password.length < minLength) {
        return false
    }

    if (minNumber === 0 || minLetter === 0) {
        return true
    }

    var regex1 = /[0-9]/;
    if (password.match(regex1).length < minNumber) {
        return false
    }

    var regex2 = /[A-Za-z]/;
    if (password.match(regex2).length < minLetter) {
        return false
    }
    return true
}
module.exports = passwordValidator;