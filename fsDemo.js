//import fs from 'fs';
import { readFile } from 'fs';
import fs from 'fs/promises';

/*fs.readFile("./test.txt", "utf8", (err, data) => {
    if (err) {
        console.error("Error reading file:", err);
        return;
    }
    console.log("File contents:", data);
});

const data = fs.readFileSync("./test.txt", "utf8");
console.log("Synchronous file contents:", data);*/

/*fs.readFile("./test.txt", "utf8")
    .then((data) => {
        console.log("File contents (Promise):", data);
    })
    .catch((err) => {
        console.error("Error reading file (Promise):", err);
    });*/

const readFileAsync = async () => {
    try {
        const data = await fs.readFile("./test.txt", "utf8");
        console.log("File contents (Async/Await):", data);
    } catch (err) {
        console.error("Error reading file (Async/Await):", err);
    }
};

const writeFile = async () => {
    try {
        await fs.writeFile("./output.txt", "Hello, World!", "utf8");
        console.log("File written successfully.");
    } catch (err) {
        console.error("Error writing file:", err);
    }   
};

const appendFile = async () => {
    try {
        await fs.appendFile("./output.txt", "\nAppended content.", "utf8");
        console.log("File appended successfully.");
    } catch (err) {
        console.error("Error appending file:", err);
    }
};

writeFile();
readFile();
appendFile();