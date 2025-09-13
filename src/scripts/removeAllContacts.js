import fs from 'node:fs/promises';
import { PATH_DB } from "../constants/contacts.js";

export const removeAllContacts = async () => {
    const data = await fs.readFile(PATH_DB, 'utf-8');

    const contactsArr = JSON.parse(data);
    contactsArr.splice(0, contactsArr.length);
    const clearArr = JSON.stringify(contactsArr);

    const newData = await fs.writeFile(PATH_DB, clearArr, 'utf-8'); 

    return newData;
};

removeAllContacts();
