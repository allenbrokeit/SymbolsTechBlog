const fs = require('fs');
const path = require('path');

const weightMap = {
  'medium': '500',
  'semibold': '600',
  'bold': '700',
  'extrabold': '800'
};

const dirs = ['symbols/components', 'symbols/pages'];

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  const regex = /fontWeight:\s*['"\`](\w+)['"\`]/g;
  content = content.replace(regex, (match, val) => {
    if (weightMap[val]) {
      changed = true;
      return `fontWeight: '${weightMap[val]}'`;
    }
    return match;
  });

  if (changed) {
    console.log(`Updated fontWeight in ${filePath}`);
    fs.writeFileSync(filePath, content, 'utf8');
  }
}

function walkDir(dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.js')) {
      processFile(fullPath);
    }
  }
}

dirs.forEach(walkDir);