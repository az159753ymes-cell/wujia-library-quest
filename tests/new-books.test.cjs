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
assert.match(html, /<label for="newBookTitle">你找到的新書名稱<\/label><input id="newBookTitle"/);
assert.match(html, /id="newBookThought"/);
assert.match(html, /讀完封面與封底，你對這本書有什麼想法/);
assert.match(html, /id="newBookExample"><p>書名：《會走路的圖書館》<\/p><p>我在想圖書館會不會自己去找想看書的人呢？讀完封底後，我更想知道它會去哪裡。<\/p>/);
assert.doesNotMatch(html, /這邊是舉例/);
assert.ok(html.indexOf('id="newBookExample"') < html.indexOf('id="newBookForm"'), 'the example should appear before both answer fields');
assert.match(html, /id="endingReview"/);
assert.match(html, /id="endingNext"/);
assert.ok(fs.statSync(path.join(root, 'assets', 'new-books-display.webp')).size > 50000);
for (const asset of ['snack.webp','student-offering-snack.webp']) {
  assert.ok(fs.statSync(path.join(root, 'assets', asset)).size > 50000);
}

const source = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const block = source.slice(source.indexOf('let observedNewBookTitle ='), source.indexOf('let selectedPiece = null;'));
const nodes = {
  newBookTitle: {value:'', focused:false, focus() {this.focused=true;}},
  newBookThought: {value:'', focused:false, focus() {this.focused=true;}},
  newBookFeedback: {textContent:''},
  endingBook: {textContent:''},
  endingReview: {hidden:true},
  endingReviewTitle: {textContent:''},
  endingReviewThought: {textContent:''},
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
assert.equal(rewarded, 0, 'a blank thought must not award pieces');
assert.equal(nodes.newBookThought.focused, true);
assert.match(nodes.newBookFeedback.textContent, /封面與封底/);
nodes.newBookThought.value = '  看到書名時，我猜主角會在圖書館冒險。\n讀完封底後，我想知道結局。  ';
submit();
assert.equal(rewarded, 1, 'a nonempty title should pass without a preset book list');
assert.equal(shown, 'reward');
vm.runInContext('finishStory()', context);
assert.equal(shown, 'reward', 'the ending stays locked until all nine pieces are placed');
context.placedPieces = new Set(Array.from({length:9},(_,index) => index));
vm.runInContext('finishStory()', context);
assert.equal(shown, 'ending');
assert.equal(nodes.endingStage.dataset.phase, 'handover');
assert.equal(nodes.endingReview.hidden, true);
assert.match(nodes.endingTitle.textContent, /拼好的零食/);
vm.runInContext('advanceEnding()', context);
assert.equal(nodes.endingStage.dataset.phase, 'choda');
assert.equal(nodes.endingReview.hidden, true);
assert.equal(nodes.endingBook.textContent, '你在新書陳列區找到《任意一本現場看到的書》，\n五誥棧圖書館還有許多好書供你閱覽，\n歡迎下次再來五誥棧圖書館找我玩喔！');
vm.runInContext('advanceEnding()', context);
assert.equal(nodes.endingStage.dataset.phase, 'librarian');
assert.equal(nodes.endingReview.hidden, false);
assert.equal(nodes.endingReviewTitle.textContent, '任意一本現場看到的書');
assert.equal(nodes.endingReviewThought.textContent, '看到書名時，我猜主角會在圖書館冒險。\n讀完封底後，我想知道結局。');
assert.equal(nodes.endingBook.innerHTML, '要休館了，請把平板拿給<strong class="librarian-name">藍琳老師</strong>檢查！');
assert.equal(nodes.endingNext.classList.hidden, true);
assert.equal(nodes.brandRestart.disabled, false);
assert.equal(nodes.app.dataset.replayReady, 'true');
console.log('PASS: mission three requires a thought and shows both answers for teacher review');
