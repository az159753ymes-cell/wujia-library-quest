const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

class Element {
  constructor(tag = 'div') {
    this.tag = tag;
    this.children = [];
    this.dataset = {};
    this.attributes = {};
    this.events = {};
    this.animations = [];
    this.style = { setProperty() {} };
    this.offsetWidth = tag === 'button' ? 80 : 120;
    this.offsetHeight = tag === 'button' ? 60 : 75;
    this.clientWidth = 900;
    this.clientHeight = 360;
    this.isConnected = true;
    const classes = new Set();
    this.classList = {
      add: (...names) => names.forEach(name => classes.add(name)),
      remove: (...names) => names.forEach(name => classes.delete(name)),
      contains: name => classes.has(name),
      toggle: (name, value) => value ? classes.add(name) : classes.delete(name),
    };
    Object.defineProperty(this, 'className', {set: value => {
      classes.clear();
      value.split(/\s+/).filter(Boolean).forEach(name => classes.add(name));
    }});
  }
  append(child) { this.children.push(child); child.parent = this; child.isConnected = true; }
  replaceChildren(...children) { this.children = []; children.forEach(child => this.append(child)); }
  remove() { this.parent?.children.splice(this.parent.children.indexOf(this), 1); this.isConnected = false; }
  setAttribute(name, value) { this.attributes[name] = value; }
  addEventListener(name, handler) { this.events[name] = handler; }
  setPointerCapture() {}
  querySelectorAll(selector) {
    if (selector === '.flying-book') return this.children.filter(child => child.classList.contains('flying-book'));
    if (selector === '.flying-book:not(.returning)') return this.children.filter(child => child.classList.contains('flying-book') && !child.classList.contains('returning'));
    throw Error(`Unexpected selector: ${selector}`);
  }
  getBoundingClientRect() {
    const left = Number.parseFloat(this.style.left) || 0;
    const top = Number.parseFloat(this.style.top) || 0;
    return {left, top, width: this.offsetWidth, height: this.offsetHeight, right: left + this.offsetWidth, bottom: top + this.offsetHeight};
  }
  animate(frames, options) { this.animations.push({frames, options}); return {finished: new Promise(() => {})}; }
}

const source = fs.readFileSync(require('node:path').join(__dirname, '..', 'script.js'), 'utf8');
const html = fs.readFileSync(require('node:path').join(__dirname, '..', 'index.html'), 'utf8');
assert.match(html, /class="return-zone"[^>]*><div class="return-box"[^>]*id="returnBox"[\s\S]*?<div class="choda-ambush" id="chodaAmbush"/);
assert.match(html, /id="rulesTitle">22 秒飛書挑戰/);
assert.doesNotMatch(html, /id="gameMessage"/);
const block = source.slice(source.indexOf('const ALL_CODES ='), source.indexOf('const dialogue = ['));
assert.ok(block.startsWith('const ALL_CODES ='));
const ids = ['flightArea','returnBox','gameOver','game','comboTrail','comboLine','comboBadge','score','waveLabel','chodaAmbush','timer'];
const nodes = Object.fromEntries(ids.map(id => [id, new Element()]));
let now = 0;
let shown = '';
const delayed = [];
const context = vm.createContext({
  document: {createElement: tag => new Element(tag)},
  window: {addEventListener() {}},
  performance: {now: () => now},
  setTimeout: (callback,delay) => { const timer = {callback,delay}; delayed.push(timer); return timer; },
  clearTimeout: timer => { const index = delayed.indexOf(timer); if (index >= 0) delayed.splice(index,1); },
  setInterval: () => 1, clearInterval() {},
  $: selector => nodes[selector.slice(1)],
  show: name => { shown = name; nodes.game.classList.toggle('active', name === 'game'); },
  renderDialogue() {},
  gameTimer: null, score: 0, bookSerial: 0, activeStroke: null,
  ambushed: false, codeOrder: [], activeCodes: [], completedCodes: new Set(), gamePhase: 0,
  gameStart: 0, dialogueIndex: 0, finaleTimer: null, gameOverTimer: null, ambushBurstTimer: null,
});
vm.runInContext(block, context);
vm.runInContext('startGame()', context);
const live = () => nodes.flightArea.querySelectorAll('.flying-book:not(.returning)');
assert.equal(shown, 'game');
assert.equal(nodes.timer.textContent, '22');
assert.equal(vm.runInContext('codeOrder.length', context), 8);
assert.equal(live().length, 9);
const initialCodes = [...vm.runInContext('codeOrder.slice(0,3)', context)];
const assertScatteredTriples = () => {
  const groups = new Map();
  live().forEach(book => groups.set(book.dataset.code, [...(groups.get(book.dataset.code) || []), book]));
  const positions = live().map(book => `${book.style.left},${book.style.top}`);
  assert.equal(new Set(positions).size, positions.length, 'books should occupy distinct scattered positions');
  for (const books of groups.values()) {
    assert.equal(books.length, 3);
  }
};
assertScatteredTriples();

const first = live()[0];
const matching = live().filter(book => book.dataset.code === first.dataset.code);
const center = book => {
  const r = book.getBoundingClientRect();
  return {clientX: r.left + r.width / 2, clientY: r.top + r.height / 2};
};
nodes.flightArea.events.pointerdown({target: {closest: () => first}, pointerType: 'touch', pointerId: 1, preventDefault() {}, ...center(first)});
nodes.flightArea.events.pointermove({pointerId: 1, ...center(matching[1])});
nodes.flightArea.events.pointermove({pointerId: 1, ...center(matching[2])});
nodes.flightArea.events.pointerup({pointerId: 1, ...center(matching[2])});
assert.equal(nodes.score.textContent, '3');
assert.equal(live().length, 6, 'a completed number should disappear without replenishment');
assert.equal(live().some(book => book.dataset.code === first.dataset.code), false);
assertScatteredTriples();
const mouseBook = live()[0];
nodes.flightArea.events.pointerdown({target: {closest: () => mouseBook}, pointerType: 'mouse', button: 0, pointerId: 2, preventDefault() {}, ...center(mouseBook)});
nodes.flightArea.events.pointerup({pointerId: 2, ...center(mouseBook)});
assert.equal(nodes.score.textContent, '3', 'one book should not count as a completed chain');
assert.equal(live().length, 6);
assertScatteredTriples();
const partial = live().filter(book => book.dataset.code === mouseBook.dataset.code);
const closestPair = [[0,1],[0,2],[1,2]].sort((a,b) => {
  const distance = pair => Math.hypot(center(partial[pair[0]]).clientX-center(partial[pair[1]]).clientX,center(partial[pair[0]]).clientY-center(partial[pair[1]]).clientY);
  return distance(a)-distance(b);
})[0].map(index => partial[index]);
nodes.flightArea.events.pointerdown({target: {closest: () => closestPair[0]}, pointerType: 'mouse', button: 0, pointerId: 3, preventDefault() {}, ...center(closestPair[0])});
nodes.flightArea.events.pointermove({pointerId: 3, ...center(closestPair[1])});
nodes.flightArea.events.pointerup({pointerId: 3, ...center(closestPair[1])});
assert.equal(nodes.score.textContent, '3', 'two books should remain in play');
assert.equal(live().length, 6);

now = 5900; vm.runInContext('tick()', context);
assert.equal(live().length, 6, 'only the first three codes should appear during the first six seconds');
now = 6000; vm.runInContext('tick()', context);
assert.equal(live().length, 21);
const newCodes = new Set(live().map(book => book.dataset.code).filter(code => !initialCodes.includes(code)));
assert.equal(newCodes.size, 5);
assertScatteredTriples();
now = 20000; vm.runInContext('tick()', context);
assert.equal(nodes.chodaAmbush.classList.contains('show'), false, 'Choda should not arrive at the old 20-second mark');
now = 21900; vm.runInContext('tick()', context);
assert.equal(live().length, 21, 'the second wave lasts sixteen seconds');
assert.equal(nodes.chodaAmbush.classList.contains('show'), false);
now = 22000; vm.runInContext('tick()', context);
assert.equal(live().length, 21, 'the return-box burst follows Choda’s arrival');
assert.equal(nodes.chodaAmbush.classList.contains('show'), true);
assert.equal(nodes.returnBox.classList.contains('ambush'), true);
assert.equal(nodes.gameOver.classList.contains('hidden'), true, 'GAME OVER should wait for the books to fly out of the box');
delayed.find(timer => timer.delay === 450).callback();
assert.equal(live().length, 24);
assertScatteredTriples();
const returnedBook = live().find(book => book.dataset.code === first.dataset.code);
assert.match(returnedBook.animations[0].frames[0].transform, /^translate\(/, 'collected books should fly out of the return box');
assert.equal(returnedBook.animations[0].options.duration, 1450);
assert.equal(nodes.timer.textContent, '0');
assert.equal(nodes.score.textContent, '0');
assert.equal(shown, 'game');
const stormBook = live()[0];
nodes.flightArea.events.pointerdown({target: {closest: () => stormBook}, pointerType: 'touch', pointerId: 4, preventDefault() {}, ...center(stormBook)});
assert.equal(vm.runInContext('activeStroke', context), null);
delayed.find(timer => timer.delay === 2350).callback();
assert.equal(nodes.gameOver.classList.contains('hidden'), false);
delayed.find(timer => timer.delay === 4200).callback();
assert.equal(shown, 'dialogue');
console.log('PASS: 22-second 3+5 code waves, Choda beside box, delayed return-box burst and GAME OVER');
