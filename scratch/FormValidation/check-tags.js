const fs = require('fs');
const content = fs.readFileSync('d:\\03_PROJECTS\\KrishiConnect-main\\components\\Dashboard\\ManageOrdersClient.jsx', 'utf8');

let tags = [];
let stack = [];

// Simple tag extractor
const regex = /<\/?([a-zA-Z0-9]+)/g;
let match;
while ((match = regex.exec(content)) !== null) {
  const tag = match[0];
  if (tag.startsWith('</')) {
    const tagName = tag.substring(2);
    if (stack.length === 0) {
      console.log(`Unexpected closing tag: ${tag} at position ${match.index}`);
    } else {
      const last = stack.pop();
      if (last !== tagName) {
        console.log(`Mismatched tag: expected </${last}>, found ${tag} at position ${match.index}`);
      }
    }
  } else {
    const tagName = tag.substring(1);
    // Ignore self-closing tags like <img />, <Input /> etc.
    // Actually, in JSX many things can be self-closing.
    // This script is too simple for JSX.
    stack.push(tagName);
  }
}
console.log(`Remaining stack: ${stack.join(', ')}`);
