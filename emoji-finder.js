const fs = require('fs');
const path = require('path');

const emojiRegex = /(\p{Emoji_Presentation}|\p{Extended_Pictographic})/gu;

const ignoreDirs = ['node_modules', '.git', '.next', 'out', 'public'];
const ignoreExts = ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico', '.woff', '.woff2', '.ttf'];

const out = [];

function scanDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (ignoreDirs.includes(file)) continue;
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      scanDir(fullPath);
    } else if (stat.isFile()) {
      if (ignoreExts.some(ext => fullPath.endsWith(ext))) continue;
      try {
        const content = fs.readFileSync(fullPath, 'utf8');
        const lines = content.split('\n');
        lines.forEach((line, index) => {
          const match = line.match(emojiRegex);
          if (match) {
            out.push(`${fullPath}:${index + 1}: ${match.join('')}`);
          }
        });
      } catch (e) {
        // ignore read errors
      }
    }
  }
}

scanDir('.');
fs.writeFileSync('emojis.txt', out.join('\n'));
