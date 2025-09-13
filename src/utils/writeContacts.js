import { PATH_DB } from '../constants/contacts.js';
import fs from 'node:fs/promises';

export const writeContacts = async (updatedContacts) => {
    try { 
        const data = await fs.writeFile( updatedContacts, PATH_DB, 'utf-8');
        return data;
    } catch (err) { 
        console.error('Ошибка чтения файла:', err.message);
        return null;
    }
};
