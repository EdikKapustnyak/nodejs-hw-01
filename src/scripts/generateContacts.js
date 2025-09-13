import fs from "node:fs/promises";
import { createFakeContact } from '../utils/createFakeContact.js';
import { PATH_DB } from "../constants/contacts.js";

const generateContacts = async (number) => {
    let existingContacts = [];
    try { 
        const fileData = await fs.readFile(PATH_DB, "utf-8");
        existingContacts = JSON.parse(fileData);
    } catch (err) { 
        if (err.code !== "ENOENT"){
            throw err;
        }
    }
    const newContacts = Array.from({length: number}, () => createFakeContact());
    const updatedContacts = [...existingContacts, ...newContacts];
    const data = JSON.stringify(updatedContacts, null, 2);

    await fs.writeFile(PATH_DB, data, 'utf-8');
    
    return data;
};

generateContacts(5);
