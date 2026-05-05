const fs = require('fs');
const path = require('path');

const dirs = ['symbols/components', 'symbols/pages'];

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  const props = ['margin', 'padding', 'gap', 'width', 'height', 'top', 'bottom', 'left', 'right', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'marginTop', 'marginBottom', 'marginLeft', 'marginRight'];
  
  const propRegex = new RegExp(`(${props.join('|')}):\\s*['"\`]([\\w\\d\\s]+)['"\`]`, 'g');
  
  let changed = false;
  const newContent = content.replace(propRegex, (match, prop, val) => {
    const parts = val.split(' ');
    const newParts = parts.map(p => {
      if (/^\d+$/.test(p)) return 'sp' + p;
      if (p === 'px') return 'spPx';
      return p;
    });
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
