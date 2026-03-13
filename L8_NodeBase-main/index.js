const path = require('path');

require('dotenv').config({ path: path.resolve(__dirname, '.env.development') });

const { USER_NAME, USER_SURNAME, GROUP_NUMBER, LIST_NUMBER, MODE } = process.env;

console.log(`Студент: ${USER_SURNAME} ${USER_NAME}`);
console.log(`Группа: ${GROUP_NUMBER}, Номер в списке: ${LIST_NUMBER}`);

const bcrypt = require('bcrypt');

console.log(`\n--- Режим работы: ${MODE} ---`);

const pass = "student_secret";
console.log("Начинаю шифрование 13 паролей...");

for (let i = 1; i <= 13; i++) {
    const label = `Пароль №${i}`;
    console.time(label);
    bcrypt.hash(pass, 10).then(() => {
        console.timeEnd(label);
    });
}