function passwordValidator(password) {
    if (password.length < 8) {
        return false
    }

    var rege = /[0-9]/g;
    if (password.search(rege) === -1) {
        return false
    }

    var rege1 = /[a-z]/g;
    var rege2 = /[A-Z]/g;
    if (password.search(rege1) === -1 && password.search(rege2) === -1) {
        return false
    }

    return true;
}
module.exports = passwordValidator;