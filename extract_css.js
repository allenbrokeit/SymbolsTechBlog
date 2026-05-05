const fs = require('fs');
const html = fs.readFileSync('symbols.html', 'utf8');
const styles = html.match(/<style.*?>(.*?)<\/style>/g);
if (styles) {
  const css = styles.join('\n');
  fs.writeFileSync('symbols.css', css);
}
