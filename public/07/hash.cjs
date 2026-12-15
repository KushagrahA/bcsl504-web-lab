const { createHash } = require('node:crypto');
const text = process.argv.slice(2).join(' ');
console.log(createHash('sha256').update(text, 'utf8').digest('hex'));
