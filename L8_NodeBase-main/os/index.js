const os = require('os');
const path = require('path');
const dotenv = require('dotenv');


const envPath = path.resolve(__dirname, '..', '.env');
dotenv.config({ path: envPath });

const getOsInfo = () => {
    console.log("--- Системная информация ---");
    console.log({
        platform: os.platform(),
        freeMemory: `${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
        homeDir: os.homedir(),
        hostname: os.hostname(),
        networkInterfaces: os.networkInterfaces()
    });
};

const checkMemory = () => {
    const freeGB = os.freemem() / 1024 / 1024 / 1024;
    console.log(`\nДостаточно памяти (>4GB): ${freeGB > 4 ? "Да" : "Нет"}`);
};

const secureInfoAction = () => {
    const currentMode = (process.env.MODE || '').trim();
    
    console.log(`Проверка доступа... (Текущий режим: "${currentMode}")`);

    if (currentMode === 'admin') {
        getOsInfo();
    } else {
        console.log(" Доступ запрещен. Требуется режим admin.");
    }
};

secureInfoAction();
checkMemory();