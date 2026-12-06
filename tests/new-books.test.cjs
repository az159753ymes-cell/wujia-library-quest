const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.match(html, /id="newBooksIntro"/);
assert.match(html, /id="newBooksGame"/);
assert.match(html, /id="newBookForm"/);
assert.doesNotMatch(html, /請先去圖書館的新書陳列區參觀。|我看到的新書是/);
assert.match(html, /id="newBookTitle"[^>]*aria-label="新書名稱"/);
assert.match(html, /id="endingNext"/);
assert.ok(fs.statSync(path.join(root, 'assets', 'new-books-display.png')).size > 100000);
for (const asset of ['snack-cutout.png','student-offering-snack.png']) {
  assert.ok(fs.statSync(path.join(root, 'assets', asset)).size > 100000);
}

const source = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const block = source.slice(source.indexOf('let observedNewBookTitle ='), source.indexOf('let selectedPiece = null;'));
const nodes = {
  newBookTitle: {value:'', focused:false, focus() {this.focused=true;}},
  newBookFeedback: {textContent:''},
  endingBook: {textContent:''},
  endingStage: {dataset:{}},
  endingSpeaker: {textContent:''},
  endingTitle: {textContent:''},
  endingNext: {textContent:'',hidden:false,classList:{toggle(name,hidden){this.hidden=hidden;}}},
  brandRestart: {disabled:true},
  app: {dataset:{replayReady:'false'}},
};
let rewarded = 0;
let shown = '';
const context = vm.createContext({
  $: selector => nodes[selector.slice(1)],
  show: screen => {shown=screen;},
  awardThirdPuzzle: () => {rewarded++;},
  placedPieces: new Set(),
});
vm.runInContext(block, context);
const submit = () => vm.runInContext('completeNewBookMission({preventDefault(){}})', context);
nodes.newBookTitle.value = '   ';
submit();
assert.equal(rewarded, 0);
assert.equal(nodes.newBookTitle.focused, true);
assert.match(nodes.newBookFeedback.textContent, /新書陳列區/);
nodes.newBookTitle.value = '  任意一本現場看到的書  ';
submit();
assert.equal(rewarded, 1, 'a nonempty title should pass without a preset book list');
assert.equal(shown, 'reward');
vm.runInContext('finishStory()', context);
assert.equal(shown, 'reward', 'the ending stays locked until all nine pieces are placed');
context.placedPieces = new Set(Array.from({length:9},(_,index) => index));
vm.runInContext('finishStory()', context);
assert.equal(shown, 'ending');
assert.equal(nodes.endingStage.dataset.phase, 'handover');
assert.match(nodes.endingTitle.textContent, /拼好的零食/);
vm.runInContext('advanceEnding()', context);
assert.equal(nodes.endingStage.dataset.phase, 'choda');
assert.equal(nodes.endingBook.textContent, '你在新書陳列區找到《任意一本現場看到的書》，\n五誥棧圖書館還有許多好書供你閱覽，\n歡迎下次再來五誥棧圖書館找我玩喔！');
vm.runInContext('advanceEnding()', context);
assert.equal(nodes.endingStage.dataset.phase, 'librarian');
assert.equal(nodes.endingBook.innerHTML, '要休館了，請把平板拿給<strong class="librarian-name">藍琳老師</strong>檢查！');
assert.equal(nodes.endingNext.classList.hidden, true);
assert.equal(nodes.brandRestart.disabled, false);
assert.equal(nodes.app.dataset.replayReady, 'true');
console.log('PASS: mission three and three-step finale with observed title');
