import fs from 'node:fs/promises';
import { PATH_DB } from "../constants/contacts.js";
import { createFakeContact } from "../utils/createFakeContact.js";

export const addOneContact = async () => {
        let contactArr = [];
        const contact = createFakeContact();

        try { 
            const fileData = await fs.readFile(PATH_DB, "utf-8");
            contactArr = JSON.parse(fileData);
        } catch (err) { 
            if (err.code !== "ENOENT"){
                throw err;
            }
        }
        const newContact = [...contactArr, contact];
        const data = JSON.stringify(newContact, null, 2);
        await fs.writeFile(PATH_DB, data, 'utf-8');
        return data;
    };

addOneContact();
