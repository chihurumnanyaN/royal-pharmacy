const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('./src');
let replacedFiles = 0;
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes('px-5')) {
    // Replace px-5 with px-3
    content = content.replace(/(?<=['"\s`])px-5(?=['"\s`])/g, 'px-3');
    content = content.replace(/(?<=['"\s`])lg:px-5(?=['"\s`])/g, 'lg:px-3');
    content = content.replace(/(?<=['"\s`])md:px-5(?=['"\s`])/g, 'md:px-3');
    
    fs.writeFileSync(file, content, 'utf8');
    replacedFiles++;
    console.log(`Updated ${file}`);
  }
});
console.log(`Done. Updated ${replacedFiles} files.`);
