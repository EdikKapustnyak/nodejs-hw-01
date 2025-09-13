import fs from 'node:fs/promises';
import { PATH_DB } from "../constants/contacts.js";

export const removeLastContact = async () => {
    const data = await fs.readFile(PATH_DB, 'utf-8');

    const contactsArr = JSON.parse(data);
    if (contactsArr.length > 0 ) { 
        contactsArr.pop();
        const newContacts = JSON.stringify(contactsArr, null, 2);
        await fs.writeFile(PATH_DB, newContacts, 'utf-8');
    } else { 
        console.log('Contacts array dont have contacts!');
    }
    return contactsArr;
};

removeLastContact();
