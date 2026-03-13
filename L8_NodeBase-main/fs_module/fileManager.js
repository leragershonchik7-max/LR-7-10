const fs = require('fs');
const fsPromises = require('fs/promises');
const path = require('path');

// Асинхронная запись (пример)
const writeFileAsync = async (filePath, data) => {
    await fsPromises.writeFile(filePath, data, 'utf-8');
};

// Чтение
const readFileAsync = async (filePath) => {
    return await fsPromises.readFile(filePath, 'utf-8');
};

// Изменение (перезапись)
const updateFileAsync = async (filePath, newData) => {
    await writeFileAsync(filePath, newData);
};

// Удаление данных (очистка контента)
const clearFileAsync = async (filePath) => {
    await fsPromises.writeFile(filePath, '', 'utf-8');
};

// Очистка шума (цифры долой, регистр вниз)
const cleanNoiseAsync = async (filePath) => {
    const content = await readFileAsync(filePath);
    const cleaned = content.replace(/[0-9]/g, '').toLowerCase();
    await writeFileAsync(filePath, cleaned);
};

// Копирование
const copyFileAsync = async (src, dest) => {
    await fsPromises.copyFile(src, dest);
};

// Директории
const createDirAsync = async (dirPath) => {
    if (!fs.existsSync(dirPath)) await fsPromises.mkdir(dirPath);
};

const deleteDirAsync = async (dirPath) => {
    await fsPromises.rm(dirPath, { recursive: true, force: true });
};

// Список путей (рекурсивно)
const listFiles = (dir, fileList = []) => {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const name = path.join(dir, file);
        if (name.includes('node_modules') || name.includes('.git')) return;
        if (fs.statSync(name).isDirectory()) {
            listFiles(name, fileList);
        } else {
            fileList.push(name);
        }
    });
    return fileList;
};

const writeFileSync = (filePath, data) => fs.writeFileSync(filePath, data, 'utf-8');
const readFileSync = (filePath) => fs.readFileSync(filePath, 'utf-8');
const createDirSync = (dirPath) => {
    if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath);
};
const deleteFileSync = (filePath) => fs.unlinkSync(filePath);

// Обновленный экспорт (добавь всё сюда)
module.exports = { 
    writeFileAsync, readFileAsync, updateFileAsync, 
    clearFileAsync, cleanNoiseAsync, copyFileAsync,
    createDirAsync, deleteDirAsync, listFiles,
    writeFileSync, readFileSync, createDirSync, deleteFileSync // синхронные
};