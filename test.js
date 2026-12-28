const fs = require('fs');
const { execSync } = require('child_process');

fs.writeFileSync('test.txt', 'a\nb\na\nc\nb\n');
execSync('node deduper.js test.txt output.txt');
const output = fs.readFileSync('output.txt', 'utf8');
console.log(output);
if (output === 'a\nc\nb\n') {
    console.log('Test passed');
} else {
    console.error('Test failed');
    process.exit(1);
}
