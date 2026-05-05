const fs = require('fs');
const path = require('path');

const fontSizeMap = {
  'xs': '0.75rem',
  'sm': '0.875rem',
  'base': '1rem',
  'lg': '1.125rem',
  'xl': '1.25rem',
  '2xl': '1.5rem',
  '3xl': '1.875rem',
  '4xl': '2.25rem',
  '5xl': '3rem',
  '6xl': '3.75rem'
};

const defaultLineHeights = {
  'xs': '1rem',
  'sm': '1.25rem',
  'base': '1.5rem',
  'lg': '1.75rem',
  'xl': '1.75rem',
  '2xl': '2rem',
  '3xl': '2.25rem',
  '4xl': '2.5rem',
  '5xl': '1',
  '6xl': '1'
};

const lineHeightMap = {
  'tight': '1.25',
  'snug': '1.375',
  'normal': '1.5',
  'relaxed': '1.625',
  '1': '1'
};

const dirs = ['symbols/components', 'symbols/pages'];

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // Replace fontSize
  const fsRegex = /fontSize:\s*['"\`](\w+)['"\`]/g;
  content = content.replace(fsRegex, (match, val) => {
    if (fontSizeMap[val]) {
      changed = true;
      return `fontSize: '${fontSizeMap[val]}', lineHeight: '${defaultLineHeights[val]}'`;
    }
    return match;
  });

  // Replace lineHeight (overrides the defaults added above if they exist sequentially)
  // Wait, replacing lineHeight might be trickier if it's already replaced. 
  // Let's just do a simple replacement for lineHeight string values
  const lhRegex = /lineHeight:\s*['"\`](\w+)['"\`]/g;
  content = content.replace(lhRegex, (match, val) => {
    if (lineHeightMap[val]) {
      changed = true;
      return `lineHeight: '${lineHeightMap[val]}'`;
    }
    return match;
  });

  if (changed) {
    console.log(`Updated typography in ${filePath}`);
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