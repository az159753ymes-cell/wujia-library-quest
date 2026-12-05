const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.match(html, /id="newBooksIntro"/);
assert.match(html, /id="newBooksGame"/);
assert.match(html, /id="newBookForm"/);
assert.ok(fs.statSync(path.join(root, 'assets', 'new-books-display.png')).size > 100000);

const source = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const block = source.slice(source.indexOf('let observedNewBookTitle ='), source.indexOf('let selectedPiece = null;'));
const nodes = {
  newBookTitle: {value:'', focused:false, focus() {this.focused=true;}},
  newBookFeedback: {textContent:''},
  endingBook: {textContent:''},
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
assert.equal(nodes.endingBook.textContent, '你在新書陳列區找到了《任意一本現場看到的書》。');
console.log('PASS: blank title blocked, any observed title accepted, ending unlocked at 9 pieces');
