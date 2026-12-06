const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname,'..');
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
const script = fs.readFileSync(path.join(root,'script.js'),'utf8');
const css = fs.readFileSync(path.join(root,'styles.css'),'utf8');
assert.match(html,/id="reward"[\s\S]*id="sortIntro"[\s\S]*id="sortLesson"/);
assert.doesNotMatch(script,/\$\('#nextMission'\)\.addEventListener\('click', startCallNumberIntro\)/);
assert.match(css,/#sortIntro[^{]*\{/);
assert.match(html,/data-call-field="year">2024<\/span>/);
const lesson = html.slice(html.indexOf('id="sortLesson"'),html.indexOf('id="sortGame"'));
assert.doesNotMatch(lesson,/先看教學影片，再把書依索書號從小到大排回書架/);
assert.match(css,/#sortLesson \.sort-lesson-card\{text-align:left\}/);
assert.ok(fs.statSync(path.join(root,'assets','call-number-spine.png')).size > 100000);

const fields = ['special','classification','author','year','volume','copy','accession'].map(name => ({
  dataset:{callField:name},
  classes:new Set(),
  classList:{toggle(className,enabled) { if (enabled) this.owner.classes.add(className); else this.owner.classes.delete(className); }}
}));
fields.forEach(field => {field.classList.owner = field;});
const nodes = Object.fromEntries(['sortIntroProgress','sortIntroTitle','sortIntroText','sortIntroNext'].map(id => [id,{textContent:'',focus(){this.focused=true;}}]));
nodes.sortIntro = {dataset:{}};
let shown = '';
const context = vm.createContext({
  $: selector => nodes[selector.slice(1)],
  document:{querySelectorAll: () => fields},
  show: id => {shown=id;}
});
const introBlock = script.slice(script.indexOf('const callNumberIntro = ['),script.indexOf('const sortRounds = ['));
vm.runInContext(introBlock,context);
vm.runInContext('startCallNumberIntro()',context);
assert.equal(shown,'sortIntro');
assert.match(script,/bindSortTap\(\$\('#sortIntroNext'\), advanceCallNumberIntro\)/);
assert.notEqual(nodes.sortIntroNext.focused,true);
assert.equal(nodes.sortIntroProgress.textContent,'1／7');
assert.equal(fields[0].classes.has('spotlight'),true);
assert.match(nodes.sortIntroText.textContent,/R 是特藏號/);

const expectedHighlights = [
  ['special'],['classification'],['author'],['year'],['volume','copy'],['accession'],['classification','author']
];
for (let index=1;index<expectedHighlights.length;index++) {
  vm.runInContext('advanceCallNumberIntro()',context);
  assert.equal(nodes.sortIntroProgress.textContent,`${index+1}／7`);
  assert.deepEqual(fields.filter(field => field.classes.has('spotlight')).map(field => field.dataset.callField),expectedHighlights[index]);
  if (index === 3) {
    assert.equal(nodes.sortIntroTitle.textContent,'年代版本號');
    assert.match(nodes.sortIntroText.textContent,/2024 是年代版本號/);
  }
  if (index === 4) {
    assert.equal(nodes.sortIntroTitle.textContent,'冊次號與複本號');
    assert.match(nodes.sortIntroText.textContent,/v\.1 是冊次號/);
    assert.match(nodes.sortIntroText.textContent,/c\.2 是複本號/);
  }
  if (index === 5) assert.match(nodes.sortIntroText.textContent,/登錄號，\n是屬於五誥棧圖書館的專屬標記/);
}
assert.equal(nodes.sortIntroText.textContent,'先看示範影片，再開始書架秩序戰。\n記住！先比分類號，由小到大；相同時再比作者號。');
assert.equal(nodes.sortIntro.dataset.line,'final');
assert.equal(nodes.sortIntroNext.textContent,'看示範影片');
vm.runInContext('advanceCallNumberIntro()',context);
assert.equal(shown,'sortLesson');
vm.runInContext('startCallNumberIntro()',context);
assert.equal(nodes.sortIntroProgress.textContent,'1／7');
console.log('PASS: Choda explains each call-number field before the existing lesson video');
