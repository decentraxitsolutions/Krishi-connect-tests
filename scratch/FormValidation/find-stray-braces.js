const fs = require('fs');
const content = fs.readFileSync('d:\\03_PROJECTS\\KrishiConnect-main\\components\\Dashboard\\ManageOrdersClient.jsx', 'utf8');
const lines = content.split('\n');

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.includes('}') && !line.trim().startsWith('}') && !line.trim().startsWith('</') && !line.includes('{')) {
    // This might be a stray } at the end of a line or something
    console.log(`Line ${i + 1}: ${line.trim()}`);
  }
}
