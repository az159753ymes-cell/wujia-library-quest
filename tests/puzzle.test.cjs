const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

class Element {
  constructor() {
    this.children = [];
    this.dataset = {};
    this.events = {};
    this.attributes = {};
    const classes = new Set();
    this.classList = {
      add: name => classes.add(name),
      remove: name => classes.delete(name),
      contains: name => classes.has(name),
      toggle: (name, active) => active ? classes.add(name) : classes.delete(name),
    };
    Object.defineProperty(this, 'className', {set: value => {
      classes.clear();
      value.split(/\s+/).forEach(name => classes.add(name));
    }});
  }
  setAttribute(name, value) { this.attributes[name] = value; }
  addEventListener(name, handler) { this.events[name] = handler; }
  append(child) { this.children.push(child); child.parent = this; }
  replaceChildren() { this.children = []; }
  remove() { this.parent.children.splice(this.parent.children.indexOf(this), 1); }
}

const source = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
assert.match(html, /id="reward" aria-label="拼圖獎勵"[\s\S]*class="puzzle-workspace"><div class="puzzle-board"/);
assert.doesNotMatch(html, /取得三片拼圖！/);
const block = source.slice(source.indexOf('let selectedPiece = null;'));
const nodes = {puzzleBoard: new Element(), puzzleTray: new Element(), puzzleMessage: new Element(), puzzleDone: new Element()};
const all = selector => {
  if (selector === '.puzzle-piece') return nodes.puzzleTray.children;
  if (selector === '.puzzle-slot.placed') return nodes.puzzleBoard.children.filter(el => el.classList.contains('placed'));
  throw Error(selector);
};
let seed = 123456789;
const randomMath = Object.create(Math);
randomMath.random = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 2 ** 32);
let pendingAdvance = null;
const visits = [];
const context = vm.createContext({
  Math: randomMath,
  $: selector => nodes[selector.slice(1)],
  window: {setTimeout: callback => {pendingAdvance = callback; return 1;},clearTimeout: () => {pendingAdvance = null;}},
  startCallNumberIntro: () => visits.push('sortIntro'),
  startNewBooksMission: () => visits.push('newBooksIntro'),
  finishStory: () => visits.push('ending'),
  document: {
    createElement: () => new Element(),
    querySelectorAll: all,
    querySelector: selector => {
      const [, kind, index] = selector.match(/^\.(puzzle-slot|puzzle-piece)\[data-index="(\d+)"\]$/) || [];
      return (kind === 'puzzle-slot' ? nodes.puzzleBoard : nodes.puzzleTray).children.find(el => el.dataset.index === index);
    },
  },
});
vm.runInContext(block, context);
const combinations = new Set();
for (let run = 0; run < 20; run++) {
  vm.runInContext('renderPuzzle()', context);
  const pieces = nodes.puzzleTray.children.map(el => Number(el.dataset.index));
  assert.equal(nodes.puzzleBoard.children.length, 9);
  assert.equal(pieces.length, 3);
  assert.equal(new Set(pieces).size, 3);
  assert.ok(pieces.some(index => index > 2), 'the top row must not be the entire reward');
  combinations.add([...pieces].sort().join(','));
}
assert.ok(combinations.size > 1, 'rewards should vary between plays');

const pieces = [...nodes.puzzleTray.children];
for (const piece of pieces) {
  piece.events.click();
  vm.runInContext(`placePiece(${piece.dataset.index})`, context);
}
assert.equal(all('.puzzle-slot.placed').length, 3);
assert.equal(nodes.puzzleTray.children.length, 3);
assert.ok(nodes.puzzleTray.children.every(piece => piece.classList.contains('placed')));
assert.equal(nodes.puzzleMessage.textContent, '');
assert.equal(pendingAdvance, null, '拼好三片後不應自動跳頁');
assert.equal(nodes.puzzleDone.classList.contains('hidden'), false, '拼好三片後應顯示拼好了按鈕');
nodes.puzzleDone.events.click();
assert.deepEqual(visits, ['sortIntro']);
vm.runInContext('awardSecondPuzzle()', context);
assert.equal(nodes.puzzleBoard.children.length, 9);
assert.equal(nodes.puzzleTray.children.length, 3);
assert.equal(all('.puzzle-slot.placed').length, 3);
assert.equal(vm.runInContext('awardedPieces.size', context), 6);
assert.equal(nodes.puzzleDone.classList.contains('hidden'), true);
for (const piece of [...nodes.puzzleTray.children]) {
  piece.events.click();
  vm.runInContext(`placePiece(${piece.dataset.index})`, context);
}
assert.equal(all('.puzzle-slot.placed').length, 6);
assert.equal(nodes.puzzleDone.classList.contains('hidden'), false);
nodes.puzzleDone.events.click();
assert.deepEqual(visits, ['sortIntro','newBooksIntro']);
vm.runInContext('awardThirdPuzzle()', context);
assert.equal(nodes.puzzleBoard.children.length, 9);
assert.equal(nodes.puzzleTray.children.length, 3);
assert.equal(all('.puzzle-slot.placed').length, 6);
assert.equal(vm.runInContext('awardedPieces.size', context), 9);
assert.equal(nodes.puzzleDone.classList.contains('hidden'), true);
for (const piece of [...nodes.puzzleTray.children]) {
  piece.events.click();
  vm.runInContext(`placePiece(${piece.dataset.index})`, context);
}
assert.equal(all('.puzzle-slot.placed').length, 9);
assert.equal(nodes.puzzleDone.classList.contains('hidden'), false);
nodes.puzzleDone.events.click();
assert.deepEqual(visits, ['sortIntro','newBooksIntro','ending']);
console.log('PASS: random rewards preserve placed pieces across all three missions, reaching 9 of 9');
