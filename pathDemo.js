import path from 'path';

const filePath = "./dir1/dir2/test.txt";

console.log(path.basename(filePath));

console.log(path.dirname(filePath));

const __dirname = path.dirname(__filename);
const __filename = url.fileURLToPath(import.meta.url);

const filePath2 = patjh.join(__dirname, 'dir1', 'dir2', 'file.txt');


const filePath3 = path.resolve('dir1', 'dir2', 'file.txt');