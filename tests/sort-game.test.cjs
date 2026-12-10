const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

class Element {
  constructor() {
    this.children = [];
    this.dataset = {};
    this.events = {};
    this.style = {};
    this.scrollLeft = 0;
    this.classes = new Set();
    this.classList = {
      add: name => this.classes.add(name),
      remove: name => this.classes.delete(name),
      contains: name => this.classes.has(name),
    };
  }
  set className(value) { this.classes = new Set(value.split(/\s+/)); }
  setAttribute() {}
  addEventListener(name, handler) { this.events[name] = handler; }
  replaceChildren() { this.children = []; }
  append(child) { child.parent = this; this.children.push(child); }
  pause() { this.paused = true; }
  setPointerCapture(id) { this.capturedPointer = id; }
  getBoundingClientRect() {
    if (!this.parent) return {left:100,right:900,top:50,bottom:400,width:800};
    const left = 120 + this.parent.children.indexOf(this) * 170;
    return {left,right:left+150,top:60,bottom:350,width:150};
  }
  focus() { this.focused = true; }
}

const source = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const bindTapSource = source.slice(source.indexOf('let lastHandledTouchTap = 0;'),source.indexOf("bindSortTap($('#checkSort')")).replace("bindSortTap($('#sortIntroNext'), advanceCallNumberIntro);",'').replace("$('#startSortGame').addEventListener('click', startSortGame);",'').replace("$('#replaySortVideo').addEventListener('click', replaySortLesson);",'');
const touchButton = new Element();
const nextButton = new Element();
let touchActions = 0;
let nextActions = 0;
let tapTime = 1000;
vm.runInNewContext(`${bindTapSource} bindSortTap(button, () => { onAction(); }); bindSortTap(nextButton, () => { onNextAction(); });`, {
  button: touchButton, nextButton, onAction: () => { touchActions++; }, onNextAction: () => { nextActions++; }, Date: {now: () => tapTime}, Math
});
touchButton.events.pointerdown({pointerType:'touch',pointerId:7,clientX:10,clientY:10});
touchButton.events.pointerup({pointerType:'touch',pointerId:7,clientX:10,clientY:10});
assert.equal(touchActions, 1, 'one touch must activate the sort button');
touchButton.events.click();
assert.equal(touchActions, 1, 'synthetic click must not activate it twice');
nextButton.events.click();
assert.equal(nextActions, 0, 'synthetic click retargeted to the replacement button must be suppressed');
tapTime = 1800;
touchButton.events.click();
assert.equal(touchActions, 2, 'keyboard and mouse clicks still activate once');
tapTime = 2600;
touchButton.events.pointerdown({pointerType:'touch',pointerId:8,clientX:10,clientY:10});
touchButton.events.pointerup({pointerType:'touch',pointerId:8,clientX:27,clientY:10});
assert.equal(touchActions, 3, 'slight finger movement must still activate on pointerup');
tapTime = 3400;
touchButton.events.pointerdown({pointerType:'touch',pointerId:9,clientX:10,clientY:10});
touchButton.events.pointerup({pointerType:'touch',pointerId:9,clientX:35,clientY:10});
touchButton.events.click();
assert.equal(touchActions, 4, 'a browser click after finger movement must not be suppressed');
assert.match(html, /id="sortVideo"[^>]*playsinline[^>]*muted[^>]*disablepictureinpicture/);
assert.doesNotMatch(html, /id="sortVideo"[^>]*\scontrols(?:\s|>)/);
assert.match(html, /src="assets\/sort-lesson\.mp4" type="video\/mp4"/);
assert.match(html, /id="replaySortVideo"[^>]*>再看一次<\/button><button class="primary" id="startSortGame"/);
assert.ok(fs.statSync(path.join(__dirname, '..', 'assets', 'sort-lesson.mp4')).size > 100000);
assert.doesNotMatch(html, /id="restart"/);
assert.match(html, /先依第一行的分類號，從小到大排好。/);
assert.doesNotMatch(html, /按住書卡，拖到想放的位置/);
assert.doesNotMatch(html, /id="sortRound"/);
assert.match(html, /class="sort-result-row"><p class="sort-feedback"[^>]*><\/p><div class="sort-actions">/);
const replaySource = source.slice(source.indexOf('function setSortLessonActionsReady'),source.indexOf('function show(id)'));
const replayButtons = Object.fromEntries(['replaySortVideo','startSortGame'].map(id => [id, {
  disabled:false, waiting:false, classList:{toggle(name,on){this.owner.waiting=on;}}
}]));
for (const button of Object.values(replayButtons)) button.classList.owner = button;
const replayVideo = {currentTime:12, paused:false, pause(){this.paused=true;}, play(){this.paused=false;return Promise.resolve();}};
const replayContext = vm.createContext({$: selector => selector === '#sortVideo' ? replayVideo : replayButtons[selector.slice(1)]});
vm.runInContext(replaySource, replayContext);
vm.runInContext('setSortLessonActionsReady(true)', replayContext);
assert.equal(replayButtons.replaySortVideo.disabled, false);
assert.equal(replayButtons.startSortGame.disabled, false);
vm.runInContext('replaySortLesson()', replayContext);
assert.equal(replayVideo.currentTime, 0);
assert.equal(replayVideo.paused, false);
assert.equal(replayButtons.replaySortVideo.waiting, true);
assert.equal(replayButtons.startSortGame.disabled, true);
const block = source.slice(source.indexOf('const sortRounds = ['), source.indexOf('let selectedPiece = null;'));
const ids = ['sortVideo','sortInstruction','sortFeedback','sortPassStamp','checkSort','nextSort','sortShelf'];
const nodes = Object.fromEntries(ids.map(id => [id,new Element()]));
let shown = '';
let rewards = 0;
const context = vm.createContext({
  document: {createElement: () => new Element()},
  $: selector => nodes[selector.slice(1)],
  show: screen => {shown = screen;},
  awardSecondPuzzle: () => {rewards++;},
});
vm.runInContext(block, context);
assert.equal(vm.runInContext('sortRounds.length', context), 3);
assert.equal(vm.runInContext('compareCallNumbers({classification:"012.12",author:"764"},{classification:"012.9",author:"195"}) < 0', context), true);
assert.equal(vm.runInContext('compareCallNumbers({classification:"012.119",author:"386"},{classification:"012.12",author:"247"}) < 0', context), true);
assert.equal(vm.runInContext('compareCallNumbers({classification:"012.901",author:"304"},{classification:"012.9",author:"195"}) > 0', context), true);
assert.equal(vm.runInContext('compareCallNumbers({classification:"550.4",author:"207"},{classification:"550.4",author:"924"}) < 0', context), true);
const firstTwo = JSON.parse(vm.runInContext('JSON.stringify(sortRounds.slice(0,2).map(round => round.books))',context));
assert.equal(firstTwo[0].length,5);
assert.equal(firstTwo[1].length,5);
assert.equal(new Set(firstTwo[0].map(book => book.classification)).size,5);
assert.equal(new Set(firstTwo[0].map(book => book.author)).size,5);
assert.ok(firstTwo[0].every(book => /^\d{3}\.\d$/.test(book.classification)));
assert.equal(new Set(firstTwo[1].map(book => book.classification)).size,1);
assert.equal(new Set(firstTwo[1].map(book => book.author)).size,5);
assert.ok(firstTwo.flat().every(book => !['011.6','011.8','012.6','019'].includes(book.classification)));
assert.equal(vm.runInContext('finalSortFillers.nearTwelve.length',context),4);
assert.equal(vm.runInContext('finalSortFillers.nearNine.length',context),4);

const finalVariants = new Set();
for (let attempt=0;attempt<20;attempt++) {
  const books = JSON.parse(vm.runInContext('JSON.stringify(buildFinalSortBooks())',context));
  assert.equal(books.length,5);
  assert.ok(books.some(book => book.classification === '012.12'));
  assert.ok(books.some(book => book.classification === '012.9'));
  assert.ok(books[3].classification.startsWith('012.'));
  assert.ok(books[4].classification.startsWith('012.'));
  assert.ok(books[3].classification !== books[4].classification);
  assert.ok(books.every(book => !['011.6','011.8','012.6','019'].includes(book.classification)));
  finalVariants.add(books.map(book => `${book.classification}/${book.author}`).join(','));
}
assert.ok(finalVariants.size > 1, 'the final wave should draw different book cards');

vm.runInContext('startSortGame()', context);
assert.equal(shown, 'sortGame');
assert.equal(nodes.sortVideo.paused, true);
assert.equal(nodes.sortShelf.children.length, 5);
const thirdOnThisPlay = JSON.parse(vm.runInContext('JSON.stringify(sortRounds[2].books)',context));
assert.equal(thirdOnThisPlay.length,5);
const beforeDrag = vm.runInContext('sortOrder.map(book => book.id).join(",")', context);
const first = nodes.sortShelf.children[0];
assert.equal(first.events.click, undefined);
first.events.pointerdown({button:0,pointerId:1,clientX:150,clientY:100,preventDefault(){}});
first.events.pointermove({pointerId:1,clientX:900,clientY:100});
assert.equal(nodes.sortShelf.children[4].classList.contains('drop-after'), true);
first.events.pointerup({pointerId:1,clientX:900,clientY:100});
assert.notEqual(vm.runInContext('sortOrder.map(book => book.id).join(",")', context), beforeDrag);
assert.equal(vm.runInContext('sortOrder[4].id', context), beforeDrag.split(',')[0]);

for (let round=0;round<3;round++) {
  assert.equal(nodes.sortPassStamp.dataset.round, String(round+1));
  assert.equal(nodes.sortInstruction.textContent, '先依第一行的分類號，從小到大排好。');
  assert.equal(nodes.sortInstruction.classList.contains('hidden'), false);
  vm.runInContext('sortOrder = [...sortRounds[sortRoundIndex].books].sort(compareCallNumbers).reverse()', context);
  vm.runInContext('checkSort()', context);
  assert.match(nodes.sortFeedback.textContent, /再看看/);
  if (round === 2) assert.match(nodes.sortFeedback.textContent, /。\n第一行/);
  vm.runInContext('sortOrder = [...sortRounds[sortRoundIndex].books].sort(compareCallNumbers)', context);
  vm.runInContext('checkSort()', context);
  assert.equal(nodes.sortFeedback.textContent, '');
  assert.equal(nodes.sortPassStamp.classList.contains('visible'), true);
  assert.equal(nodes.nextSort.classList.contains('hidden'), false);
  vm.runInContext('nextSortRound()', context);
}
assert.equal(rewards, 1);
assert.equal(shown, 'reward');
console.log('PASS: sort by classification then second line, pointer drag insertion, three rounds, second reward');
