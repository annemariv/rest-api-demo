const bcrypt = require('bcrypt');
const myPassword = 'test123';

//hash - räsi

console.time('time taken to generate salt');
const salt = bcrypt.genSaltSync(10); //10 ringi
console.log('this is salt', salt);
console.timeEnd('time taken to generate salt');

console.time('time taken to generate hash');
const hashedPassword = bcrypt.hashSync(myPassword, salt);
console.log(myPassword + " is your password & this is hashed password: " + hashedPassword);