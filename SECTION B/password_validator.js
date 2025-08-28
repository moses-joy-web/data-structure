function isStrongPassword(password) {
    if (password.length < 8) return false;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasDigit = /[0-9]/.test(password);
    return hasUpper && hasLower && hasDigit;
}


const pwd = prompt('Enter password to validate:');
if (isStrongPassword(pwd)) {
    console.log('Password is strong.');
} else {
    console.log('Password is not strong.');
}
