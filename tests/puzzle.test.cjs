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
const block = source.slice(source.indexOf('let selectedPiece = null;'));
const nodes = {puzzleBoard: new Element(), puzzleTray: new Element(), puzzleMessage: new Element(), rewardTitle: new Element(), nextMission: new Element(), nextMission3: new Element(), finishStory: new Element()};
const all = selector => {
  if (selector === '.puzzle-piece') return nodes.puzzleTray.children;
  if (selector === '.puzzle-slot.placed') return nodes.puzzleBoard.children.filter(el => el.classList.contains('placed'));
  throw Error(selector);
};
let seed = 123456789;
const randomMath = Object.create(Math);
randomMath.random = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 2 ** 32);
const context = vm.createContext({
  Math: randomMath,
  $: selector => nodes[selector.slice(1)],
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
assert.equal(nodes.puzzleTray.children.length, 0);
assert.equal(nodes.puzzleMessage.textContent, '拼好了！');
assert.equal(nodes.nextMission.classList.contains('hidden'), false);
vm.runInContext('awardSecondPuzzle()', context);
assert.equal(nodes.puzzleBoard.children.length, 9);
assert.equal(nodes.puzzleTray.children.length, 3);
assert.equal(all('.puzzle-slot.placed').length, 3);
assert.equal(vm.runInContext('awardedPieces.size', context), 6);
assert.equal(nodes.rewardTitle.textContent, '再取得 3 片拼圖！');
for (const piece of [...nodes.puzzleTray.children]) {
  piece.events.click();
  vm.runInContext(`placePiece(${piece.dataset.index})`, context);
}
assert.equal(all('.puzzle-slot.placed').length, 6);
assert.equal(nodes.nextMission3.classList.contains('hidden'), false);
vm.runInContext('awardThirdPuzzle()', context);
assert.equal(nodes.puzzleBoard.children.length, 9);
assert.equal(nodes.puzzleTray.children.length, 3);
assert.equal(all('.puzzle-slot.placed').length, 6);
assert.equal(vm.runInContext('awardedPieces.size', context), 9);
for (const piece of [...nodes.puzzleTray.children]) {
  piece.events.click();
  vm.runInContext(`placePiece(${piece.dataset.index})`, context);
}
assert.equal(all('.puzzle-slot.placed').length, 9);
assert.equal(nodes.finishStory.classList.contains('hidden'), false);
assert.equal(nodes.rewardTitle.textContent, '完整的零食圖案！');
console.log('PASS: random rewards preserve placed pieces across all three missions, reaching 9 of 9');
