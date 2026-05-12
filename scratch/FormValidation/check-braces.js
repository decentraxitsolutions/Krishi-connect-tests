const fs = require('fs');
const content = fs.readFileSync('d:\\03_PROJECTS\\KrishiConnect-main\\components\\Dashboard\\ManageOrdersClient.jsx', 'utf8');

let openCount = 0;
let closeCount = 0;

for (let i = 0; i < content.length; i++) {
  if (content[i] === '{') openCount++;
  if (content[i] === '}') closeCount++;
}

console.log(`Open: ${openCount}, Close: ${closeCount}`);

// Also count ( and )
let openParen = 0;
let closeParen = 0;
for (let i = 0; i < content.length; i++) {
  if (content[i] === '(') openParen++;
  if (content[i] === ')') closeParen++;
}
console.log(`Open Paren: ${openParen}, Close Paren: ${closeParen}`);
