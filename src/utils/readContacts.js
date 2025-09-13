import { PATH_DB } from '../constants/contacts.js';
import fs from 'node:fs/promises';

export const readContacts = async ( ) => {
    try { 
    const data = await fs.readFile(PATH_DB, "utf-8");
    return console.log(data);
    } catch (error) {
        console.error('Ошибка чтения файла:', error.message);
        return null;
    }
};

readContacts();