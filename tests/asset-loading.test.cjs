const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname,'..');
const source = ['index.html','styles.css','script.js'].map(file => fs.readFileSync(path.join(root,file),'utf8')).join('\n');
const assets = [...new Set(source.match(/assets\/[a-z0-9-]+\.webp/g) || [])];
assert.ok(assets.length >= 15,'game art should use compressed image assets');
assert.doesNotMatch(source,/assets\/[a-z0-9-]+\.png/,'active game must not request large PNG art');
const bytes = assets.reduce((sum,file) => sum + fs.statSync(path.join(root,file)).size,0);
assert.ok(bytes < 2.5 * 1024 * 1024,`referenced art exceeds 2.5 MB: ${bytes}`);
console.log(`PASS: ${assets.length} game images total ${(bytes/1024/1024).toFixed(2)} MB`);
