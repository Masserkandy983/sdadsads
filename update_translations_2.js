const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'utils', 'translations.ts');
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(/'Please describe your issue':/g, "'Please describe your request':");

fs.writeFileSync(filePath, content);
console.log("Replaced 'Please describe your issue' with 'Please describe your request' globally.");
