const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname,'..');
const source = fs.readFileSync(path.join(root,'script.js'),'utf8');
const bankBlock = source.slice(0,source.indexOf('const $ ='));
const chooserBlock = source.slice(source.indexOf('function pick(array)'),source.indexOf('function startMission()'));
const saved = new Map();
const storage = {
  getItem:key => saved.has(key) ? saved.get(key) : null,
  setItem:(key,value) => saved.set(key,value)
};
function newContext() {
  const context = vm.createContext({sessionStorage:storage,Math:{random:() => .25,floor:Math.floor}});
  vm.runInContext(bankBlock+chooserBlock,context);
  return context;
}

let context = newContext();
assert.equal(vm.runInContext('BOOK_BANK.easy.length',context),10);
assert.equal(vm.runInContext('BOOK_BANK.hard.length',context),10);
assert.equal(vm.runInContext('BOOK_BANK.easy.some(book => book.title.includes("台灣史100件"))',context),false);
assert.equal(vm.runInContext('BOOK_BANK.easy.some(book => book.answer.startsWith("2"))',context),true);
assert.ok(fs.statSync(path.join(root,'assets','books','0010922303.jpg')).size > 40000);
assert.equal(fs.existsSync(path.join(root,'assets','books','0010026978.webp')),false);

const first = vm.runInContext('pickQuizPair().map(book => book.answer[0]).join("")',context);
context = newContext(); // Reloading the page in the same tab retains the category queue.
const second = vm.runInContext('pickQuizPair().map(book => book.answer[0]).join("")',context);
assert.deepEqual(new Set(first+second),new Set('0235'));
const third = vm.runInContext('pickQuizPair()',context);
assert.equal(third.length,2);
assert.equal(vm.runInContext('quizCoverageQueue.length',context),0);
console.log('PASS: first two plays cover classes 0, 2, 3, 5 and keep one easy plus one hard book');
