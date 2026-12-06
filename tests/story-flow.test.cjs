const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const script = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');
const opening = script.slice(script.indexOf('let openingIndex = 0;'), script.indexOf('function show(id)'));
const nodes = Object.fromEntries(['story','storySpeaker','storyTitle','storyText','storyProgress','storyNext','storyReply'].map(id => [id, {dataset:{}, classes:new Set()}]));
for (const node of Object.values(nodes)) {
  node.classList = {
    toggle: (name, active) => active ? node.classes.add(name) : node.classes.delete(name),
    contains: name => node.classes.has(name),
  };
}
const context = vm.createContext({$: selector => nodes[selector.slice(1)]});
vm.runInContext(opening, context);
vm.runInContext('renderOpening()', context);
assert.equal(nodes.story.dataset.speaker, 'librarian');
assert.equal(nodes.storyProgress.textContent, '1／6');
assert.match(nodes.storyText.textContent, /呀？\n今天想找什麼書？\n我可以幫你們。$/);
assert.doesNotMatch(nodes.storyText.textContent, /[。！？](?!\n|$)/);
for (let step = 0; step < 5; step++) {
  vm.runInContext('advanceOpening()', context);
  assert.doesNotMatch(nodes.storyText.textContent, /[。！？](?!\n|$)/, '每個句號、驚嘆號與問號後都應換行');
  if (step === 1) assert.match(nodes.storyText.textContent, /排好，\n那邊的書架又傳來聲音/);
  if (step === 3) {
    assert.match(nodes.storyText.textContent, /起來。\n我剛才/);
    assert.match(nodes.storyText.textContent, /了！\n請幫我/);
  }
}
assert.equal(nodes.story.dataset.speaker, 'student');
assert.equal(nodes.story.dataset.step, '5');
assert.equal(nodes.storyTitle.textContent, '「我來幫忙！」');
assert.equal(nodes.storyProgress.textContent, '6／6');
assert.equal(nodes.storyNext.classList.contains('hidden'), true);
assert.equal(nodes.storyReply.classList.contains('hidden'), false);
vm.runInContext('advanceOpening()', context);
assert.equal(nodes.storyProgress.textContent, '6／6');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
assert.match(html, /id="arrival"[^>]*>[\s\S]*class="arrival-librarian"[\s\S]*class="arrival-student"/);
assert.match(script, /show\('arrival'\);[\s\S]*show\('story'\);\s*\$\('#storyNext'\)\.focus\(\);/);
const quiz = html.slice(html.indexOf('<section class="screen" id="quiz"'), html.indexOf('<section class="screen" id="reward"'));
assert.ok(quiz.indexOf('id="quizInstruction"') < quiz.indexOf('class="book-display"'));
assert.ok(quiz.indexOf('id="bookImage"') < quiz.indexOf('id="bookTitle"'));
assert.ok(quiz.indexOf('id="bookTitle"') < quiz.indexOf('class="answer-row"'));
assert.match(quiz, /class="answer-row"><label for="answer">分類號：<\/label><input[^>]+><\/div><button[^>]+>確認歸類<\/button>/);
assert.doesNotMatch(quiz, /quizStage|quizProgress|quizTitle/);
assert.match(script, /\$\('#bookTitle'\)\.textContent = `《\$\{book\.title\}》`;/);
const css = fs.readFileSync(path.join(__dirname, '..', 'styles.css'), 'utf8');
assert.match(css, /#story \.story-dialogue,#story\[data-speaker="student"\] \.story-dialogue\{[^}]*border-radius:28px/);
assert.match(css, /#story \.story-dialogue::after\{content:''/);
assert.match(css, /#arrival \.arrival-stage\.entering \.arrival-student\{animation:student-enter \.7s ease-out 2\.2s both\}/);
assert.match(css, /#app\[data-screen="entrance"\] \.topbar,#app\[data-screen="ending"\]\[data-replay-ready="true"\] \.topbar\{display:flex\}/);
assert.match(css, /#missionIntro\{background:[^}]*choda-task-aisle\.webp/);
assert.ok(fs.existsSync(path.join(__dirname, '..', 'assets', 'choda-task-aisle.webp')));

for (const id of ['dialogue','speaker','dialogueTitle','dialogueText','dialogueNext']) {
  nodes[id] = {classes:new Set()};
  nodes[id].classList = {toggle: (name, active) => active ? nodes[id].classes.add(name) : nodes[id].classes.delete(name)};
}
context.dialogueIndex = 0;
const dialogueBlock = script.slice(script.indexOf('const dialogue = ['), script.indexOf('function nextDialogue()'));
vm.runInContext(dialogueBlock, context);
for (let index = 0; index < 5; index++) {
  context.dialogueIndex = index;
  vm.runInContext('renderDialogue()', context);
  assert.doesNotMatch(nodes.dialogueText.textContent, /[。！？](?!\n|$)/, 'sentence-ending punctuation should start a new line');
  if (index === 3) assert.match(nodes.dialogueText.textContent,/零食給你，\n你就會讓書本歸位/);
}
console.log('PASS: student reply, dialogue sentence breaks, compact quiz layout');
