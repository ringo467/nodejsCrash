import crypto from 'crypto';

const hash = crypto.createHash('sha256');
hash.update('Hello, World!');


crypto.randomBytes(16, (err, buf) => {
  if (err) throw err;
  console.log('Random Bytes:', buf.toString('hex'));
});

const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const cipher = crypto.createCipheriv(algorithm, key, iv);
let encrypted = cipher.update('Secret Message', 'utf8', 'hex');
encrypted += cipher.final('hex');
console.log('Encrypted:', encrypted);