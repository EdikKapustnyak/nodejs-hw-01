import path from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

// const pathToWorkDir = path.join(process.cwd());
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// export const PATH_DB = path.join(pathToWorkDir, "src", "db", "db.json") ;
export const PATH_DB = path.join(__dirname, "../db", "db.json");

console.log(PATH_DB);
