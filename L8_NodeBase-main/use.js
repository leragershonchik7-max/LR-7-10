const fetchData = require('./utils/fetcher');
const sortStrings = require('./utils/sorter');
const fileMgr = require('./fs_module/fileManager');
const path = require('path');

async function runTask() {
    console.log("агрузка пользователей...");
    
    const response = await fetchData('https://jsonplaceholder.typicode.com/users');
    
    if (response.error) {
        console.error("шибка:", response.error);
        return;
    }

    const names = response.data.map(u => u.name);
    const sortedNames = sortStrings(names);
    
    const emails = response.data.map(u => u.email).join('\n');

    try {
        const dirName = 'users';
        fileMgr.createDirSync(dirName); // Создаем папку

        // Записываем файлы (имена и почты)
        fileMgr.writeFileSync(path.join(dirName, 'names.txt'), sortedNames.join('\n'));
        fileMgr.writeFileSync(path.join(dirName, 'emails.txt'), emails);

        console.log("'users' создана, данные записаны!");
        
        console.log("\nСписок файлов в проекте:");
        console.log(fileMgr.listFiles('.'));

    } catch (err) {
        console.error("Ошибка ФС:", err);
    }
}

runTask();