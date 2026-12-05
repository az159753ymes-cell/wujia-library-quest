const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

class Element {
  constructor() {
    this.children = [];
    this.events = {};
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
  append(child) { this.children.push(child); }
  pause() { this.paused = true; }
}

const source = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
assert.match(html, /id="sortVideo"[^>]*controls[^>]*playsinline/);
assert.match(html, /src="assets\/sort-lesson\.mp4" type="video\/mp4"/);
assert.ok(fs.statSync(path.join(__dirname, '..', 'assets', 'sort-lesson.mp4')).size > 100000);
const block = source.slice(source.indexOf('const sortRounds = ['), source.indexOf('let selectedPiece = null;'));
const ids = ['sortVideo','sortRound','sortInstruction','sortFeedback','checkSort','nextSort','sortShelf'];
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
assert.equal(vm.runInContext('compareCallNumbers({classification:"011.6",author:"8476"},{classification:"011.8",author:"14"}) < 0', context), true);
assert.equal(vm.runInContext('compareCallNumbers({classification:"019",author:"14"},{classification:"019",author:"833"}) < 0', context), true);

vm.runInContext('startSortGame()', context);
assert.equal(shown, 'sortGame');
assert.equal(nodes.sortVideo.paused, true);
assert.equal(nodes.sortShelf.children.length, 4);
const beforeSwap = vm.runInContext('sortOrder.map(book => book.id).join(",")', context);
nodes.sortShelf.children[0].events.click();
nodes.sortShelf.children[1].events.click();
assert.notEqual(vm.runInContext('sortOrder.map(book => book.id).join(",")', context), beforeSwap);

for (let round=0;round<3;round++) {
  vm.runInContext('sortOrder = [...sortRounds[sortRoundIndex].books].sort(compareCallNumbers).reverse()', context);
  vm.runInContext('checkSort()', context);
  assert.match(nodes.sortFeedback.textContent, /再看看/);
  vm.runInContext('sortOrder = [...sortRounds[sortRoundIndex].books].sort(compareCallNumbers)', context);
  vm.runInContext('checkSort()', context);
  assert.match(nodes.sortFeedback.textContent, /排序正確/);
  assert.equal(nodes.nextSort.classList.contains('hidden'), false);
  vm.runInContext('nextSortRound()', context);
}
assert.equal(rewards, 1);
assert.equal(shown, 'reward');
console.log('PASS: sort by classification then second line, tap swap, three rounds, second reward');
