/**
 * Last-Line Deduper
 * This script reads a file and dedups it, keeping only the last occurrence of each line.
 * It's designed to be fast and simple.
 */
const fs = require('fs');

console.log('Running deduper on file...');
function dedup(inputPath, outputPath) {
    if (!fs.existsSync(inputPath)) return;
    const input = fs.readFileSync(inputPath, 'utf8');
    if (!input) return;
    const lines = input.split('\n');
    const seen = new Set();
    const result = [];

    for (let i = lines.length - 1; i >= 0; i--) {
        const line = lines[i];
        if (line !== undefined && !seen.has(line)) {
            result.push(line);
            seen.add(line);
        }
    }
    fs.writeFileSync(outputPath, result.reverse().join('\n'));
}

dedup(process.argv[2], process.argv[3]);
