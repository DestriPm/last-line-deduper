const fs = require('fs');

function dedup(inputPath, outputPath) {
    const input = fs.readFileSync(inputPath, 'utf8');
    const lines = input.split('\n');
    const seen = new Set();
    const result = [];

    for (let i = lines.length - 1; i >= 0; i--) {
        const line = lines[i];
        if (line && !seen.has(line)) {
            result.push(line);
            seen.add(line);
        }
    }
    fs.writeFileSync(outputPath, result.reverse().join('\n'));
}

dedup(process.argv[2], process.argv[3]);
