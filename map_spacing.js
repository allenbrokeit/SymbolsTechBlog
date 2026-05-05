const fs = require('fs');
const path = require('path');

const map = {
  'sp0': '0',
  'spPx': 'px',
  'sp1': 'X',
  'sp2': 'Y',
  'sp3': 'Z',
  'sp4': 'A',
  'sp6': 'B',
  'sp8': 'C',
  'sp10': 'D',
  'sp12': 'E',
  'sp16': 'F',
  'sp20': 'G',
  'sp24': 'H'
};

const dirs = ['symbols/components', 'symbols/pages'];

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  let changed = false;
  // Find properties that might have spacing tokens
  const props = ['margin', 'padding', 'gap', 'width', 'height', 'top', 'bottom', 'left', 'right', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'marginTop', 'marginBottom', 'marginLeft', 'marginRight'];
  const propRegex = new RegExp(`(${props.join('|')}):\\s*['"\`]([\\w\\d\\s]+)['"\`]`, 'g');
  
  const newContent = content.replace(propRegex, (match, prop, val) => {
    const parts = val.split(' ');
    const newParts = parts.map(p => map[p] || p);
    const newVal = newParts.join(' ');
    if (newVal !== val) changed = true;
    return `${prop}: '${newVal}'`;
  });

  if (changed) {
    console.log(`Updated ${filePath}`);
    fs.writeFileSync(filePath, newContent, 'utf8');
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
