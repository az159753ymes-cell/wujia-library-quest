/* 教師可在這裡更換題目。answer 填外校或本校館藏完整分類號；遊戲只比對前兩位。 */
const BOOK_BANK = {
  easy: [
    { title:'螞蟻雄兵的路標', answer:'387', category:'昆蟲學', hints:['書名中的主角是螞蟻，先找自然科學。','再找研究昆蟲的分類。'], cover:'0010095534', source:'https://library.kcislk.ntpc.edu.tw/webpac/bookDetail.do?id=31668' },
    { title:'世界地圖旅行', answer:'716', category:'世界地理', hints:['從「世界地圖」找主題。','這本書帶我們認識世界各地的地理。'], cover:'0010761106', source:'https://library.kcislk.ntpc.edu.tw/webpac/bookDetail.do?id=9361' },
    { title:'漫畫中國歷史關鍵時刻．3', answer:'610', category:'中國歷史', hints:['先看「中國歷史」，漫畫只是呈現方式。','找中國歷史相關分類。'], cover:'0010899030', source:'https://library.kcislk.ntpc.edu.tw/webpac/bookDetail.do?id=85699' },
    { title:'漫畫成語故事（上）', answer:'802', category:'漢語、成語', hints:['這本書用漫畫介紹成語。','找語言文字中的漢語、成語。'], cover:'0010755603-large', source:'https://library.kcislk.ntpc.edu.tw/webpac/bookDetail.do?id=8395' },
    { title:'了不起的人體', answer:'397', category:'人體學', hints:['這本書介紹我們的身體。','找自然科學中的人體相關分類。'], cover:'0010927864', source:'https://library.kcislk.ntpc.edu.tw/webpac/bookDetail.do?id=91906' },
    { title:'宗教是怎麼改變世界的？', answer:'200', category:'宗教概論', hints:['書名直接說到「宗教」，先找宗教類。','它介紹多種宗教與世界的關係；找宗教概論。'], cover:'0010922303', coverExt:'jpg', source:'https://library.kcislk.ntpc.edu.tw/webpac/bookDetail.do?id=87216' },
    { title:'藝術的故事', answer:'909', category:'藝術史', hints:['看書名中的「藝術」。','找藝術類。'], cover:'0011029348', source:'https://www.ntl.edu.tw/public/Attachment/64610483728.pdf' },
    { title:'圖解總體經濟學', answer:'551', category:'經濟學', hints:['看書名中的「經濟學」。','找經濟相關分類。'], cover:'0011039177', source:'https://library.kcislk.ntpc.edu.tw/webpac/bookDetail.do?id=79338' },
    { title:'神奇物理學', answer:'330', category:'物理學', hints:['看書名中的「物理學」。','找自然科學中的物理。'], cover:'0010934841', source:'https://www.nssh.ntpc.edu.tw/var/file/0/1000/img/24/100979526.pdf' },
    { title:'DK改變世界的數學圖鑑', answer:'310', category:'數學', hints:['看書名中的「數學」。','找自然科學中的數學。'], cover:'0010987674', source:'https://isbn.ncl.edu.tw/FCKEDITOR_UploadFiles/1703061218.pdf' }
  ],
  hard: [
    { title:'辛德勒名單：木箱上的男孩', answer:'784', category:'人物傳記', hints:['它讀起來像小說，但這位男孩是真實存在的人。','作者記述自己在二次世界大戰中的親身經歷；找傳記。'], cover:'0010644517', source:'https://library.kcislk.ntpc.edu.tw/webpac/bookDetail.do?id=14036' },
    { title:'在世界地圖上找到自己', answer:'078', category:'言論集', hints:['書名有「世界地圖」，它卻不是地圖集。','作者談社會、人生與臺灣的定位；找論集、雜著。'], cover:'0010739767', source:'https://library.kcislk.ntpc.edu.tw/webpac/bookDetail.do?id=37279' },
    { title:'作家的祕密地圖', answer:'870', category:'西洋文學研究', hints:['這些地圖不會教你認路。','它們通往《魔戒》等故事中的想像世界；找文學研究。'], cover:'0010887141', source:'https://library.kcislk.ntpc.edu.tw/webpac/bookDetail.do?id=78871' },
    { title:'漫畫天才巧克力', answer:'529', category:'教育', hints:['「漫畫」和「巧克力」都可能讓你猜錯。','這本書關心孩子的學習與成長；找教育。'], cover:'0010435217', source:'https://library.kcislk.ntpc.edu.tw/webpac/bookDetail.do?id=19339' },
    { title:'昆蟲知己李淳陽', answer:'782', category:'人物傳記', hints:['主角研究昆蟲，但這本書的主題是李淳陽這個人。','它記述李淳陽的一生；找傳記。'], cover:'0010491944-large', source:'https://library.kcislk.ntpc.edu.tw/webpac/bookDetail.do?id=71278' },
    { title:'美的歷史', answer:'180', category:'美學', hints:['想放到 900 藝術架？它並非教人畫畫。','它追問不同時代的人如何理解「美」；找哲學中的美學。'], cover:'0010331984-large', source:'https://www.ntl.edu.tw/public/Attachment/9351013794.pdf' },
    { title:'漫畫大英百科【歷史1】古文明', answer:'040', category:'百科全書', hints:['「歷史」是這一冊的主題，先看整套書的身分。','這是一套百科；找百科全書。'], cover:'0010775868', source:'https://library.kcislk.ntpc.edu.tw/webpac/bookDetail.do?id=24711' },
    { title:'從前從前有個質數……文學中隱藏的數學之美', answer:'810', category:'文學研究', hints:['「質數」讓人想到數學，但書名也提到了文學。','作者用數學觀察小說與詩歌；找文學研究。'], cover:'0010978516', source:'https://www.lib.nkust.edu.tw/portal/custom/bookex/?btId=644' },
    { title:'餐桌上的世界史', answer:'538', category:'飲食風俗', hints:['「世界史」很顯眼，卻不是它唯一的分類線索。','它從食物看人們的飲食與生活風俗；找民俗。'], cover:'0010797979', source:'https://isbn.ncl.edu.tw/FCKEDITOR_UploadFiles/1533539706.pdf' },
    { title:'一個人到處瘋慶典', answer:'861', category:'日本文學', hints:['祭典讓人想放到日本旅遊架。','高木直子把自己的祭典經歷畫成作品；找日本文學。'], cover:'0011005438', source:'https://olis.kmu.edu.tw/attachments/article/1798/201708.pdf' }
  ]
};

const $ = selector => document.querySelector(selector);
const screens = ['entrance','arrival','story','rules','game','dialogue','missionIntro','quiz','reward','sortIntro','sortLesson','sortGame','newBooksIntro','newBooksGame','ending'];
const chapterNames = { entrance:'走進圖書館', arrival:'走進圖書館', story:'故事開場', rules:'歸書規則', game:'22 秒挑戰', dialogue:'巧達現身', missionIntro:'索書號解碼', quiz:'索書號解碼', reward:'拼圖獎勵', sortIntro:'認識索書號', sortLesson:'書架秩序戰', sortGame:'書架秩序戰', newBooksIntro:'新書巡禮', newBooksGame:'新書巡禮', ending:'圖書館恢復原狀' };
// iPad Safari 的工具列會改變實際可見高度；所有畫面共用同一個可見區域。
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
function syncVisibleViewport() {
  const viewport = window.visualViewport;
  const height = viewport ? viewport.height : window.innerHeight;
  const top = viewport ? viewport.offsetTop : 0;
  document.documentElement.style.setProperty('--visible-height', `${Math.floor(height)}px`);
  document.documentElement.style.setProperty('--visible-top', `${top}px`);
  if (window.scrollY) window.scrollTo(0, 0);
}
syncVisibleViewport();
window.visualViewport?.addEventListener('resize', syncVisibleViewport);
window.visualViewport?.addEventListener('scroll', syncVisibleViewport);
window.addEventListener('resize', syncVisibleViewport);
window.addEventListener('orientationchange', () => requestAnimationFrame(syncVisibleViewport));
let gameTimer = null;
let gameStart = 0;
let ambushed = false;
let score = 0;
let bookSerial = 0;
let codeOrder = [];
let activeCodes = [];
let completedCodes = new Set();
let gamePhase = 0;
let activeStroke = null;
let finaleTimer = null;
let gameOverTimer = null;
let ambushBurstTimer = null;
let dialogueIndex = 0;
let quizPair = [];
let quizIndex = 0;
let mistakes = 0;
let solved = false;
let openingIndex = 0;
let sortLessonAutoplayTimer = null;
let chodaScenesPrepared = false;
const chodaSceneImages = [];
let newBooksBackgroundReady = Promise.resolve();
let snackDataUrlPromise = null;

function fetchAsDataUrl(src) {
  if (typeof fetch !== 'function' || typeof FileReader !== 'function') return Promise.resolve(null);
  return fetch(src)
    .then(response => response.ok ? response.blob() : null)
    .then(blob => blob ? new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    }) : null)
    .catch(() => null);
}

function prepareSnackDataUrl() {
  if (snackDataUrlPromise) return snackDataUrlPromise;
  snackDataUrlPromise = fetchAsDataUrl('assets/snack.webp').then(url => {
    if (url) window.__snackImageHref = url;
  });
  return snackDataUrlPromise;
}

function inlineBackgroundVar(cssVar, src) {
  return fetchAsDataUrl(src).then(url => {
    if (url && typeof document !== 'undefined') {
      document.documentElement.style.setProperty(cssVar, `url("${url}")`);
    }
  });
}

function warmDomImage(src) {
  let cache = document.getElementById('assetWarmCache');
  if (!cache) {
    cache = document.createElement('div');
    cache.id = 'assetWarmCache';
    cache.setAttribute('aria-hidden', 'true');
    cache.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:.001;pointer-events:none;overflow:hidden;z-index:-1';
    document.body.append(cache);
  }
  const img = new Image();
  img.decoding = 'async';
  img.alt = '';
  img.src = src;
  img.style.cssText = 'width:1px;height:1px';
  cache.append(img);
  return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
}

function prepareChodaScenes() {
  if (chodaScenesPrepared) return;
  chodaScenesPrepared = true;
  prepareSnackDataUrl();
  const bgInlineJobs = [
    ['--bg-school-library', 'assets/school-library-night-v2.webp'],
    ['--bg-call-spine', 'assets/call-number-spine.webp'],
    ['--bg-choda-aisle', 'assets/choda-task-aisle.webp'],
    ['--bg-choda-night', 'assets/choda-library-night.webp'],
    ['--bg-new-books', 'assets/new-books-display.webp']
  ].map(([cssVar, src]) => inlineBackgroundVar(cssVar, src));
  const sceneAssets = [
    'assets/school-library-night-v2.webp','assets/librarian-cutout.webp','assets/student-cutout-v5.webp',
    'assets/choda-library-night.webp','assets/choda-task-aisle.webp','assets/new-books-display.webp',
    'assets/snack.webp','assets/call-number-spine.webp','assets/choda-cutout.webp',
    'assets/story-loose-book.webp','assets/student-offering-snack.webp','assets/sort-lesson-poster.webp',
    'assets/flying-book-combo.webp','assets/classification-shelf.webp','assets/book-return-box.webp'
  ];
  const allDecoded = sceneAssets.map(src => {
    const decoded = warmDomImage(src);
    if (src === 'assets/new-books-display.webp') newBooksBackgroundReady = decoded;
    return decoded;
  });
  // 等主要場景與角色圖解碼及內嵌完畢，再於背景預載 20 本書封與第二關教學影片，不卡住前期畫面。
  Promise.all([...allDecoded, ...bgInlineJobs]).then(() => {
    for (const book of [...BOOK_BANK.easy, ...BOOK_BANK.hard]) {
      preloadBookCover(book);
    }
    const video = $('#sortVideo');
    if (video && video.preload !== 'auto') {
      video.preload = 'auto';
      try { video.load(); } catch {}
    }
  });
}
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('load', () => {
    setTimeout(prepareChodaScenes, 150);
  });
}

const openingLines = [
  { speaker:'館員', side:'librarian', title:'「歡迎來圖書館！」', text:'咦，你們還在學校呀？今天想找什麼書？我可以幫你們。' },
  { speaker:'學生', side:'student', title:'「我們想借幾本書。」', text:'謝謝館員！我們剛走到門口，就聽見裡面有翻頁的聲音。' },
  { speaker:'館員', side:'librarian', title:'「你們也聽見了嗎？」', text:'我以為只有我聽到……剛才才把書排好，\n那邊的書架又傳來聲音。' },
  { speaker:'學生', side:'student', title:'「書……自己飛起來了？」', text:'等等！那本書沒有掉下來，它真的在空中飛！' },
  { speaker:'館員', side:'librarian', title:'「請幫我把書放回去！」', text:'最近每到半夜，圖書館的書就會飛起來。我剛才發現大門也打不開了！請幫我把書放回原位，不然我們可能會被困在這裡。' },
  { speaker:'學生', side:'student', title:'「我來幫忙！」', text:'我們一起把書放回書架。館員，教我怎麼做吧！' }
];

function renderOpening() {
  const line = openingLines[openingIndex];
  $('#story').dataset.step = String(openingIndex);
  $('#story').dataset.speaker = line.side;
  $('#storySpeaker').textContent = line.speaker;
  $('#storyTitle').textContent = line.title;
  $('#storyText').textContent = line.text.replace(/([。！？])\s*(?=\S)/g,'$1\n');
  $('#storyProgress').textContent = `${openingIndex + 1}／${openingLines.length}`;
  $('#storyNext').classList.toggle('hidden', openingIndex === openingLines.length - 1);
  $('#storyReply').classList.toggle('hidden', openingIndex !== openingLines.length - 1);
}

function advanceOpening() {
  if (openingIndex >= openingLines.length - 1) return;
  openingIndex++;
  renderOpening();
}

function setSortLessonActionsReady(ready) {
  for (const selector of ['#replaySortVideo', '#startSortGame']) {
    const button = $(selector);
    button.classList.toggle('waiting-video', !ready);
    button.disabled = !ready;
  }
}

function replaySortLesson() {
  const video = $('#sortVideo');
  setSortLessonActionsReady(false);
  video.pause();
  video.currentTime = 0;
  video.play().catch(() => setSortLessonActionsReady(true));
}

function show(id) {
  $('#app').dataset.screen = id;
  if (id === 'rules' || id === 'game') prepareChodaScenes();
  if (sortLessonAutoplayTimer !== null) {
    window.clearTimeout(sortLessonAutoplayTimer);
    sortLessonAutoplayTimer = null;
  }
  if (id !== 'sortLesson') $('#sortVideo').pause();
  screens.forEach(name => document.getElementById(name).classList.toggle('active', name === id));
  $('#chapterLabel').textContent = chapterNames[id];
  window.scrollTo(0, 0);
  if (id === 'sortLesson') {
    const video = $('#sortVideo');
    setSortLessonActionsReady(false);
    const revealActions = () => setSortLessonActionsReady(true);
    video.onended = revealActions;
    video.onerror = revealActions;
    video.pause();
    video.currentTime = 0;
    sortLessonAutoplayTimer = window.setTimeout(() => {
      sortLessonAutoplayTimer = null;
      if (!$('#sortLesson').classList.contains('active') || !video.paused) return;
      video.play().catch(revealActions);
    }, 2000);
  }
}

let introPlaying = false;
function enterLibrary() {
  if (introPlaying) return;
  prepareChodaScenes();
  introPlaying = true;
  $('#enterLibrary').disabled = true;
  $('#app').dataset.screen = 'arrival';
  $('#entranceStage').classList.add('departing');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.setTimeout(() => {
    show('arrival');
    $('#arrivalStage').classList.add('entering');
    window.setTimeout(() => {
      show('story');
      $('#storyNext').focus();
    }, reducedMotion ? 300 : 3000);
  }, reducedMotion ? 100 : 700);
}

$('#enterLibrary').addEventListener('click', enterLibrary);
$('#storyNext').addEventListener('click', advanceOpening);
$('#storyReply').addEventListener('click', () => show('rules'));
$('#startGame').addEventListener('click', startGame);
$('#dialogueNext').addEventListener('click', nextDialogue);
$('#startMission').addEventListener('click', startMission);
$('#quizForm').addEventListener('submit', checkAnswer);
$('#nextQuestion').addEventListener('click', nextQuestion);
let lastHandledTouchTap = 0;
bindSortTap($('#sortIntroNext'), advanceCallNumberIntro);
$('#startSortGame').addEventListener('click', startSortGame);
$('#replaySortVideo').addEventListener('click', replaySortLesson);
function bindSortTap(button, action) {
  let touchStart = null;
  button.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch') touchStart = {id:event.pointerId,x:event.clientX,y:event.clientY};
  });
  button.addEventListener('pointerup', event => {
    if (!touchStart || event.pointerId !== touchStart.id) return;
    const distance = Math.hypot(event.clientX-touchStart.x,event.clientY-touchStart.y);
    touchStart = null;
    if (distance > 20) return;
    lastHandledTouchTap = Date.now();
    action();
  });
  button.addEventListener('pointercancel', () => { touchStart = null; });
  button.addEventListener('click', () => {
    if (Date.now() - lastHandledTouchTap < 700) return;
    action();
  });
}
bindSortTap($('#checkSort'), checkSort);
bindSortTap($('#nextSort'), nextSortRound);
$('#visitNewBooks').addEventListener('click', () => show('newBooksGame'));
$('#newBookForm').addEventListener('submit', completeNewBookMission);
$('#endingNext').addEventListener('click', advanceEnding);
$('#brandRestart').addEventListener('click', () => {
  if (endingStep !== 2 || !$('#ending').classList.contains('active')) return;
  window.location.reload();
});
renderOpening();

const ALL_CODES = Array.from({length:10}, (_,i) => `${i}00`);
const flightArea = $('#flightArea');

function shuffleCodes() {
  const codes = [...ALL_CODES];
  for (let i=codes.length-1;i>0;i--) {
    const j = Math.floor(Math.random() * (i+1));
    [codes[i],codes[j]] = [codes[j],codes[i]];
  }
  return codes;
}

function liveBooks() {
  return [...flightArea.querySelectorAll('.flying-book:not(.returning)')];
}

function spawnBook(code,slot) {
  const book = document.createElement('button');
  book.type = 'button';
  book.className = 'flying-book';
  book.dataset.code = code;
  book.dataset.slot = String(slot);
  book.dataset.bookId = String(++bookSerial);
  book.style.setProperty('--float-duration',`${(1.7 + Math.random() * .7).toFixed(2)}s`);
  book.style.setProperty('--drift-x',`${Math.round(Math.random() * 12 - 8)}px`);
  book.style.setProperty('--scatter-tilt',`${Math.round(Math.random() * 16 - 8)}deg`);
  book.innerHTML = `<span class="book-code">${code}</span>`;
  book.setAttribute('aria-label',`${code} 分類飛書，連起三本相同號碼`);
  flightArea.append(book);
  return book;
}

function spawnTriples(codes,burst=false,fromBoxCodes=new Set()) {
  const created = [];
  codes.forEach(code => { for (let slot=0;slot<3;slot++) created.push(spawnBook(code,slot)); });
  positionBooks();
  if (burst && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    created.forEach((book,index) => {
      const fromBox = fromBoxCodes.has(book.dataset.code);
      let frames;
      if (fromBox) {
        const from = $('#returnBox').getBoundingClientRect();
        const to = book.getBoundingClientRect();
        const dx = from.left + from.width/2 - to.left - to.width/2;
        const dy = from.top + from.height/2 - to.top - to.height/2;
        frames = [
          {transform:`translate(${dx}px,${dy}px) scale(.15) rotate(-22deg)`,opacity:0},
          {transform:`translate(${dx*.48}px,${dy*.48-75}px) scale(1.3) rotate(15deg)`,opacity:1,offset:.48},
          {transform:'translate(0,0) scale(1) rotate(0deg)',opacity:1}
        ];
        book.classList.add('box-released');
      } else {
        frames = [
          {transform:'translateY(-35px) scale(.3)',opacity:0},
          {transform:'translateY(0) scale(1)',opacity:1}
        ];
      }
      const animation = book.animate(frames,{duration:fromBox ? 1450 : 520,delay:(index%3)*80,easing:'cubic-bezier(.16,1,.3,1)'});
      if (fromBox) animation.finished.then(() => book.classList.remove('box-released')).catch(() => {});
    });
  }
}

function positionBooks() {
  const books = liveBooks();
  const width = flightArea.clientWidth;
  const height = flightArea.clientHeight;
  const narrow = width < 600;
  const columns = gamePhase === 0 ? (narrow ? 4 : 5) : (narrow ? 6 : 8);
  const rows = gamePhase === 0 ? 3 : (narrow ? 5 : 4);
  const cellWidth = width / columns;
  const cellHeight = height / rows;
  const slots = Array.from({length:columns * rows},(_,index) => index);
  for (let i=slots.length-1;i>0;i--) {
    const j = Math.floor(Math.random() * (i+1));
    [slots[i],slots[j]] = [slots[j],slots[i]];
  }
  books.forEach((book,index) => {
    const slot = slots[index];
    const col = slot % columns;
    const row = Math.floor(slot / columns);
    const jitterX = (Math.random() - .5) * Math.min(48,cellWidth * .4);
    const jitterY = (Math.random() - .5) * Math.min(30,cellHeight * .45);
    const x = (col + .5) * cellWidth - book.offsetWidth / 2 + jitterX;
    const y = (row + .5) * cellHeight - book.offsetHeight / 2 + jitterY;
    book.style.left = `${Math.max(0,Math.min(width - book.offsetWidth,x))}px`;
    book.style.top = `${Math.max(0,Math.min(height - book.offsetHeight,y))}px`;
  });
}

function bookAtPoint(x,y,seen) {
  return liveBooks().filter(book => !seen.has(book)).map(book => {
    const r = book.getBoundingClientRect();
    const centerX = r.left + r.width / 2;
    const centerY = r.top + r.height / 2;
    const hit = x >= r.left + 6 && x <= r.right - 6 && y >= r.top + 5 && y <= r.bottom - 5;
    return {book,hit,distance:Math.hypot(x-centerX,y-centerY)};
  }).filter(candidate => candidate.hit).sort((a,b) => a.distance - b.distance)[0]?.book;
}

function updateTrail(x,y) {
  if (!activeStroke) return;
  const area = flightArea.getBoundingClientRect();
  $('#comboTrail').setAttribute('viewBox',`0 0 ${area.width} ${area.height}`);
  const points = activeStroke.books.map(book => {
    const r = book.getBoundingClientRect();
    return `${r.left + r.width/2 - area.left},${r.top + r.height/2 - area.top}`;
  });
  points.push(`${x-area.left},${y-area.top}`);
  $('#comboLine').setAttribute('points',points.join(' '));
  const badge = $('#comboBadge');
  badge.textContent = `${activeStroke.books.length} 連擊`;
  badge.classList.remove('hidden');
  badge.style.left = `${Math.max(8,Math.min(area.width-85,x-area.left+12))}px`;
  badge.style.top = `${Math.max(8,Math.min(area.height-35,y-area.top-42))}px`;
}

function followStroke(x,y) {
  if (!activeStroke) return;
  const start = activeStroke.last;
  const distance = Math.hypot(x-start.x,y-start.y);
  const steps = Math.max(1,Math.ceil(distance / 12));
  for (let i=1;i<=steps && activeStroke;i++) {
    const px = start.x + (x-start.x) * i / steps;
    const py = start.y + (y-start.y) * i / steps;
    const book = bookAtPoint(px,py,activeStroke.seen);
    if (!book) continue;
    activeStroke.seen.add(book);
    if (book.dataset.code !== activeStroke.code) continue;
    activeStroke.books.push(book);
    book.classList.add('chained');
    if (activeStroke.books.length === 3) { finishStroke(); break; }
  }
  if (activeStroke) {
    activeStroke.last = {x,y};
    updateTrail(x,y);
  }
}

function finishStroke(interrupted=false) {
  if (!activeStroke) return;
  const books = activeStroke.books;
  activeStroke = null;
  books.forEach(book => book.classList.remove('chained'));
  $('#comboLine').setAttribute('points','');
  $('#comboBadge').classList.add('hidden');
  if (!interrupted && books.length === 3) rescueChain(books);
}

function rescueChain(books) {
  const ready = books.filter(book => book.isConnected && !book.classList.contains('returning'));
  if (ambushed || ready.length !== 3 || new Set(ready.map(book => book.dataset.code)).size !== 1) return;
  const code = ready[0].dataset.code;
  completedCodes.add(code);
  activeCodes = activeCodes.filter(item => item !== code);
  score += 3;
  $('#score').textContent = String(score);
  const box = $('#returnBox');
  box.classList.add('highlight');
  setTimeout(() => box.classList.remove('highlight'),650);
  ready.forEach(book => {
    const area = flightArea.getBoundingClientRect();
    const from = book.getBoundingClientRect();
    const to = box.getBoundingClientRect();
    book.classList.add('returning');
    book.style.left = `${from.left - area.left}px`;
    book.style.top = `${from.top - area.top}px`;
    book.style.translate = 'none';
    const dx = to.left + to.width/2 - from.left - from.width/2;
    const dy = to.top + to.height/2 - from.top - from.height/2;
    const animation = book.animate([
      {transform:'translate(0,0) scale(1)',opacity:1},
      {transform:`translate(${dx}px,${dy}px) scale(.18)`,opacity:0}
    ],{duration:600,easing:'ease-in',fill:'forwards'});
    animation.finished.then(() => book.remove()).catch(() => book.remove());
  });
}

flightArea.addEventListener('pointerdown',event => {
  if (ambushed || !$('#game').classList.contains('active') || (event.pointerType === 'mouse' && event.button !== 0)) return;
  const book = event.target.closest?.('.flying-book:not(.returning)');
  if (!book || activeStroke) return;
  event.preventDefault();
  activeStroke = {pointerId:event.pointerId,code:book.dataset.code,books:[book],seen:new Set([book]),last:{x:event.clientX,y:event.clientY}};
  book.classList.add('chained');
  flightArea.setPointerCapture(event.pointerId);
  updateTrail(event.clientX,event.clientY);
});
flightArea.addEventListener('pointermove',event => {
  if (activeStroke?.pointerId === event.pointerId) followStroke(event.clientX,event.clientY);
});
flightArea.addEventListener('pointerup',event => {
  if (activeStroke?.pointerId !== event.pointerId) return;
  followStroke(event.clientX,event.clientY);
  finishStroke();
});
flightArea.addEventListener('pointercancel',event => {
  if (activeStroke?.pointerId === event.pointerId) finishStroke();
});
window.addEventListener('resize',() => { if ($('#game').classList.contains('active') && !activeStroke) positionBooks(); });

function setGamePhase(nextPhase) {
  gamePhase = nextPhase;
  flightArea.dataset.phase = String(nextPhase);
  if (nextPhase === 0) {
    activeCodes = codeOrder.slice(0,3);
    spawnTriples(activeCodes);
    $('#waveLabel').textContent = '第 1 波｜3 種分類';
  } else if (nextPhase === 1) {
    const newCodes = codeOrder.slice(3,8);
    activeCodes.push(...newCodes);
    spawnTriples(newCodes,true);
    $('#waveLabel').textContent = '第 2 波｜新增 5 種分類';
  }
}

function chodaAmbush() {
  if (ambushed) return;
  ambushed = true;
  finishStroke(true);
  clearInterval(gameTimer); gameTimer = null;
  const booksFromBox = new Set(completedCodes);
  const box = $('#returnBox');
  box.classList.remove('highlight');
  box.classList.add('ambush');
  $('#waveLabel').textContent = '巧達打開了書箱！';
  $('#chodaAmbush').classList.add('show');
  $('#chodaAmbush').setAttribute('aria-hidden','false');
  ambushBurstTimer = setTimeout(() => {
    flightArea.querySelectorAll('.flying-book').forEach(book => book.remove());
    completedCodes.clear();
    score = 0;
    $('#score').textContent = '0';
    activeCodes = [...codeOrder];
    gamePhase = 2;
    flightArea.dataset.phase = '2';
    spawnTriples(codeOrder,true,booksFromBox);
    flightArea.classList.add('storm','ambushed');
    $('#waveLabel').textContent = '巧達把書全放出來了！';
    ambushBurstTimer = null;
  },450);
  gameOverTimer = setTimeout(() => {
    $('#gameOver').classList.remove('hidden');
    gameOverTimer = null;
  },2350);
  finaleTimer = setTimeout(() => {
    dialogueIndex = 0;
    renderDialogue();
    show('dialogue');
    if (typeof prepareMissionBooks === 'function') prepareMissionBooks();
    finaleTimer = null;
  },4200);
}

function startGame() {
  clearInterval(gameTimer);
  clearTimeout(finaleTimer); finaleTimer = null;
  clearTimeout(gameOverTimer); gameOverTimer = null;
  clearTimeout(ambushBurstTimer); ambushBurstTimer = null;
  flightArea.querySelectorAll('.flying-book').forEach(book => book.remove());
  $('#comboLine').setAttribute('points','');
  $('#comboBadge').classList.add('hidden');
  $('#gameOver').classList.add('hidden');
  $('#chodaAmbush').classList.remove('show');
  $('#chodaAmbush').setAttribute('aria-hidden','true');
  $('#returnBox').classList.remove('ambush','highlight');
  flightArea.classList.remove('storm','ambushed');
  $('#timer').classList.remove('urgent');
  $('#timer').textContent = '22';
  $('#score').textContent = '0';
  score = 0; bookSerial = 0; activeStroke = null; ambushed = false;
  completedCodes = new Set();
  codeOrder = shuffleCodes().slice(0,8);
  show('game');
  setGamePhase(0);
  gameStart = performance.now();
  gameTimer = setInterval(tick,100);
}

function tick() {
  const elapsed = (performance.now() - gameStart) / 1000;
  const remaining = Math.max(0,Math.ceil(22 - elapsed));
  $('#timer').textContent = String(remaining);
  $('#timer').classList.toggle('urgent',remaining <= 5);
  if (elapsed >= 22) { chodaAmbush(); return; }
  if (elapsed >= 6 && gamePhase === 0) setGamePhase(1);
}

const dialogue = [
  { speaker:'巧達', title:'嘿嘿，來不及了！', text:'你們忙著收書，我卻把八種書全放出來了！這場飛書風暴本來就是我弄的。' },
  { speaker:'學生', title:'原來是你！', text:'我們一直在整理，你卻又把書弄亂了！巧達，拜託你停下來！' },
  { speaker:'巧達', title:'我肚子餓了！', text:'要我乖乖停手？可以呀，先給我零食！可是我把零食的圖案拆成 9 片拼圖了。' },
  { speaker:'學生', title:'那要怎麼辦？', text:'只要把拼圖找齊、拼出零食給你，\n你就會讓書本歸位，打開圖書館的大門嗎？' },
  { speaker:'巧達', title:'一言為定！', text:'完成 3 個任務，每個任務拿到 3 片。把 9 片拼成零食圖案交給我，我就讓你們離開！先來破解索書號吧！' }
];

function renderDialogue() {
  const line = dialogue[dialogueIndex];
  $('#dialogue').classList.toggle('student-turn', line.speaker === '學生');
  $('#speaker').textContent = line.speaker;
  $('#dialogueTitle').textContent = line.title;
  $('#dialogueText').textContent = line.text.replace(/([。！？])\s*(?=\S)/g,'$1\n');
  $('#dialogueNext').textContent = dialogueIndex === dialogue.length - 1 ? '接受任務' : '繼續';
}

function nextDialogue() {
  if (dialogueIndex < dialogue.length - 1) { dialogueIndex++; renderDialogue(); }
  else { prepareMissionBooks(); show('missionIntro'); }
}

function pick(array) { return array[Math.floor(Math.random() * array.length)]; }

const quizCoverageKey = 'wujia-quiz-category-coverage-v1';
let quizCoverageQueue = null;

function pickQuizPair() {
  if (quizCoverageQueue === null) {
    const pairs = [['3','0'],['2','5']];
    if (Math.random() < .5) pairs.reverse();
    try {
      const saved = JSON.parse(sessionStorage.getItem(quizCoverageKey));
      quizCoverageQueue = Array.isArray(saved) && saved.every(pair =>
        Array.isArray(pair) && pair.length === 2 && ['0','2','3','5'].includes(pair[0]) && ['0','2','3','5'].includes(pair[1]))
        ? saved : pairs;
    } catch { quizCoverageQueue = pairs; }
  }
  const target = quizCoverageQueue.shift();
  try { sessionStorage.setItem(quizCoverageKey,JSON.stringify(quizCoverageQueue)); } catch {}
  if (!target) return [pick(BOOK_BANK.easy),pick(BOOK_BANK.hard)];
  const easy = BOOK_BANK.easy.filter(book => book.answer.startsWith(target[0]));
  const hard = BOOK_BANK.hard.filter(book => book.answer.startsWith(target[1]));
  return [pick(easy.length ? easy : BOOK_BANK.easy),pick(hard.length ? hard : BOOK_BANK.hard)];
}

let pendingQuizPair = null;
const preloadedBookCovers = new Map();

function bookCoverSrc(book) {
  return `assets/books/${book.cover}.${book.coverExt || 'webp'}`;
}

function preloadBookCover(book) {
  if (!book || typeof Image !== 'function') return;
  const src = bookCoverSrc(book);
  if (preloadedBookCovers.has(src)) return;
  const image = new Image();
  image.decoding = 'async';
  image.src = src;
  if (image.decode) image.decode().catch(() => {});
  preloadedBookCovers.set(src, image);
}

function prepareMissionBooks() {
  if (!pendingQuizPair) pendingQuizPair = pickQuizPair();
  pendingQuizPair.forEach(preloadBookCover);
}

function startMission() {
  quizPair = pendingQuizPair || pickQuizPair();
  pendingQuizPair = null;
  quizPair.forEach(preloadBookCover);
  quizIndex = 0;
  renderQuestion();
  show('quiz');
}

function renderQuestion() {
  mistakes = 0; solved = false;
  const book = quizPair[quizIndex];
  $('#bookTitle').textContent = `《${book.title}》`;
  const bookImg = $('#bookImage');
  bookImg.decoding = 'sync';
  bookImg.src = bookCoverSrc(book);
  bookImg.alt = `《${book.title}》的博客來書封`;
  bookImg.classList.toggle('zoomed-cover',book.cover === '0010435217');
  $('#answer').value = '';
  $('#answer').disabled = false;
  $('#quizForm button').disabled = false;
  $('#quizFeedback').textContent = '';
  $('#quizFeedback').className = 'quiz-feedback';
  $('#nextQuestion').classList.add('hidden');
}

function checkAnswer(event) {
  event.preventDefault();
  if (solved) return;
  const answerInput = $('#answer');
  answerInput.blur();
  const book = quizPair[quizIndex];
  const value = answerInput.value.trim().replace(/[０-９]/g, char => String(char.charCodeAt(0) - 65296));
  const feedback = $('#quizFeedback');
  if (!/^\d{3}$/.test(value)) {
    feedback.textContent = '請輸入 3 位數分類號，例如 780。';
    feedback.className = 'quiz-feedback try-again';
    return;
  }
  if (value.slice(0,2) === book.answer.slice(0,2)) {
    solved = true;
    $('#answer').disabled = true;
    $('#quizForm button').disabled = true;
    feedback.textContent = `答對了！這本書在「${book.category}」相關分類。`;
    feedback.className = 'quiz-feedback good';
    $('#nextQuestion').textContent = quizIndex === 0 ? '挑戰反差題' : '領取 3 片拼圖';
    $('#nextQuestion').classList.remove('hidden');
  } else {
    mistakes++;
    const hint = book.hints[Math.min(mistakes - 1,book.hints.length - 1)];
    feedback.textContent = `再想想！巧達提示：${hint}`;
    feedback.className = 'quiz-feedback try-again';
  }
}

function nextQuestion() {
  if (quizIndex === 0) { quizIndex = 1; renderQuestion(); }
  else { renderPuzzle(); show('reward'); }
}

const callNumberIntro = [
  {title:'書背上的密碼',text:'書背上的索書號像書的地址。這張書標最上面的 R 是特藏號，\n表示特別收藏；不是每本書都有。',fields:['special']},
  {title:'先找分類號',text:'接下來的 855 才是分類號，\n告訴我們這本書屬於哪一類。\n有特藏號時，分類號會在下一行。',fields:['classification']},
  {title:'再看作者號',text:'8966 是作者號。\n同分類的書，要看作者號，再排先後。',fields:['author']},
  {title:'年代版本號',text:'2024 是年代版本號，\n表示這本書的版本年代。',fields:['year']},
  {title:'冊次號與複本號',text:'v.1 是冊次號，表示第一冊。c.2 是複本號，表示同一本書的第二本。',fields:['volume','copy']},
  {title:'每本書的登錄號',text:'最下方的 0011234 是登錄號，\n是屬於五誥棧圖書館的專屬標記。\n每一本實體書都有自己的登錄號。',fields:['accession']},
  {title:'準備進入第二關！',text:'先看示範影片，再開始書架秩序戰。\n記住！先比分類號，由小到大；相同時再比作者號。',fields:['classification','author'],autoBreak:false}
];
let callNumberIntroIndex = 0;

function startCallNumberIntro() {
  callNumberIntroIndex = 0;
  renderCallNumberIntro();
  show('sortIntro');
}

function renderCallNumberIntro() {
  const line = callNumberIntro[callNumberIntroIndex];
  $('#sortIntro').dataset.line = line.autoBreak === false ? 'final' : '';
  $('#sortIntroProgress').textContent = `${callNumberIntroIndex + 1}／${callNumberIntro.length}`;
  $('#sortIntroTitle').textContent = line.title;
  $('#sortIntroText').textContent = line.autoBreak === false ? line.text : line.text.replace(/([。！？])\s*(?=\S)/g,'$1\n');
  document.querySelectorAll('#sortIntro [data-call-field]').forEach(field => {
    field.classList.toggle('spotlight',line.fields.includes(field.dataset.callField));
  });
  $('#sortIntroNext').textContent = callNumberIntroIndex === callNumberIntro.length - 1 ? '看示範影片' : '繼續聽';
}

function advanceCallNumberIntro() {
  if (callNumberIntroIndex < callNumberIntro.length - 1) {
    callNumberIntroIndex++;
    renderCallNumberIntro();
  } else {
    show('sortLesson');
  }
}

const sortRounds = [
  {
    instruction:'先依第一行的分類號，從小到大排好。',
    hint:'這一輪先比較分類號；小數點後只有一位，作者號暫時不用比。',
    books:[
      {id:'a',classification:'012.4',author:'527',barcode:'0011234'},
      {id:'b',classification:'215.7',author:'416',barcode:'00123567'},
      {id:'c',classification:'387.2',author:'873',barcode:'0010531'},
      {id:'d',classification:'529.6',author:'302',barcode:'0003236'},
      {id:'i',classification:'748.3',author:'645',barcode:'0016082'}
    ]
  },
  {
    instruction:'第一行的分類號都相同。依第二行作者號，從小到大排好。',
    hint:'分類號都是 550.4，改比第二行的作者號；最下方的登錄號不用比較。',
    books:[
      {id:'e',classification:'550.4',author:'207',barcode:'0013518'},
      {id:'f',classification:'550.4',author:'498',barcode:'0008172'},
      {id:'g',classification:'550.4',author:'631',barcode:'0016240'},
      {id:'h',classification:'550.4',author:'924',barcode:'0009365'},
      {id:'j',classification:'550.4',author:'756',barcode:'0015729'}
    ]
  },
  {
    instruction:'最後一輪是隨機書卡。先比分類號；相同時再比作者號。',
    hint:'小數位可以補 0 來比較，例如 012.12 小於 012.9（012.900）。第一行完全相同時，才比較第二行作者號。',
    books:[]
  }
];
const finalSortFillers = {
  nearTwelve: [
    {classification:'012.09',author:'451',barcode:'0007189'},
    {classification:'012.119',author:'386',barcode:'0013058'},
    {classification:'012.13',author:'825',barcode:'0009274'},
    {classification:'012.2',author:'579',barcode:'0014206'}
  ],
  nearNine: [
    {classification:'012.89',author:'628',barcode:'0012281'},
    {classification:'012.901',author:'304',barcode:'0016625'},
    {classification:'012.91',author:'742',barcode:'0012679'},
    {classification:'012.99',author:'467',barcode:'0009532'}
  ]
};

function buildFinalSortBooks() {
  const nearTwelve = finalSortFillers.nearTwelve[Math.floor(Math.random() * finalSortFillers.nearTwelve.length)];
  const nearNine = finalSortFillers.nearNine[Math.floor(Math.random() * finalSortFillers.nearNine.length)];
  const sameClassAuthor = ['247','531','902'][Math.floor(Math.random() * 3)];
  return [
    {id:'t1',classification:'012.12',author:'764',barcode:'0017340'},
    {id:'t2',classification:'012.9',author:'195',barcode:'0008426'},
    {id:'t3',classification:'012.12',author:sameClassAuthor,barcode:'0015283'},
    {...nearTwelve,id:'t4'},
    {...nearNine,id:'t5'}
  ];
}
let sortRoundIndex = 0;
let sortOrder = [];
let sortDrag = null;
let sortLocked = false;

function compareCallNumbers(a,b) {
  return Number(a.classification) - Number(b.classification) || Number(a.author) - Number(b.author);
}

function startSortGame() {
  $('#sortVideo').pause();
  sortRoundIndex = 0;
  sortRounds[2].books = buildFinalSortBooks();
  renderSortRound();
  show('sortGame');
}

function renderSortRound() {
  const round = sortRounds[sortRoundIndex];
  sortOrder = [...round.books];
  for (let i=sortOrder.length-1;i>0;i--) {
    const j = Math.floor(Math.random() * (i+1));
    [sortOrder[i],sortOrder[j]] = [sortOrder[j],sortOrder[i]];
  }
  const sorted = [...round.books].sort(compareCallNumbers);
  if (sortOrder.every((book,index) => book.id === sorted[index].id)) {
    [sortOrder[0],sortOrder[1]] = [sortOrder[1],sortOrder[0]];
  }
  sortDrag = null;
  sortLocked = false;
  $('#sortPassStamp').dataset.round = String(sortRoundIndex + 1);
  $('#sortInstruction').textContent = sortRounds[0].instruction;
  $('#sortInstruction').classList.remove('hidden');
  $('#sortFeedback').textContent = '';
  $('#sortPassStamp').classList.remove('visible');
  $('#checkSort').classList.remove('hidden');
  $('#nextSort').classList.add('hidden');
  renderSortBooks();
}

function renderSortBooks() {
  const shelf = $('#sortShelf');
  shelf.replaceChildren();
  sortOrder.forEach((book,index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'sort-book';
    card.setAttribute('aria-label',`第 ${index+1} 本：分類號 ${book.classification}，第二行 ${book.author}。按住拖曳排序；鍵盤可用左右方向鍵移動`);
    card.innerHTML = `<span class="sort-classification${book.classification.length > 6 ? ' compact' : ''}">${book.classification}</span><span class="sort-author">${book.author}</span>${book.volume ? `<span class="sort-volume">${book.volume}</span>` : ''}<small>${book.barcode}</small>`;
    card.addEventListener('pointerdown', event => startSortDrag(event,index,card));
    card.addEventListener('pointermove', event => moveSortDrag(event,card));
    card.addEventListener('pointerup', event => finishSortDrag(event,card));
    card.addEventListener('pointercancel', () => cancelSortDrag(card));
    card.addEventListener('keydown', event => moveSortByKeyboard(event,index));
    shelf.append(card);
  });
}

function startSortDrag(event,index,card) {
  if (sortLocked || sortDrag || event.button !== 0) return;
  event.preventDefault();
  const shelf = $('#sortShelf');
  sortDrag = {pointerId:event.pointerId,index,startX:event.clientX,startY:event.clientY,startScroll:shelf.scrollLeft,targetIndex:null,moved:false};
  card.setPointerCapture(event.pointerId);
  card.classList.add('dragging');
  card.setAttribute('aria-grabbed','true');
  $('#sortFeedback').textContent = '拖到想放的位置，再放開書卡。';
}

function moveSortDrag(event,card) {
  if (!sortDrag || sortDrag.pointerId !== event.pointerId) return;
  const shelf = $('#sortShelf');
  const dx = event.clientX - sortDrag.startX;
  const dy = event.clientY - sortDrag.startY;
  if (Math.hypot(dx,dy) > 5) sortDrag.moved = true;
  if (!sortDrag.moved) return;
  const shelfRect = shelf.getBoundingClientRect();
  if (event.clientX < shelfRect.left + 36) shelf.scrollLeft -= 12;
  if (event.clientX > shelfRect.right - 36) shelf.scrollLeft += 12;
  card.style.transform = `translate(${dx + shelf.scrollLeft - sortDrag.startScroll}px,${dy}px)`;
  const others = [...shelf.children].filter(item => item !== card);
  others.forEach(item => item.classList.remove('drop-before','drop-after'));
  if (event.clientX < shelfRect.left - 30 || event.clientX > shelfRect.right + 30 || event.clientY < shelfRect.top - 30 || event.clientY > shelfRect.bottom + 30) {
    sortDrag.targetIndex = null;
    return;
  }
  const target = others.findIndex(item => event.clientX < item.getBoundingClientRect().left + item.getBoundingClientRect().width / 2);
  sortDrag.targetIndex = target < 0 ? others.length : target;
  if (target < 0) others[others.length-1]?.classList.add('drop-after');
  else others[target].classList.add('drop-before');
}

function finishSortDrag(event,card) {
  if (!sortDrag || sortDrag.pointerId !== event.pointerId) return;
  moveSortDrag(event,card);
  const {index,targetIndex,moved} = sortDrag;
  cancelSortDrag(card);
  if (!moved || targetIndex === null || targetIndex === index) return;
  const [book] = sortOrder.splice(index,1);
  sortOrder.splice(targetIndex,0,book);
  $('#sortFeedback').textContent = '';
  renderSortBooks();
}

function cancelSortDrag(card) {
  if (!sortDrag) return;
  card.style.transform = '';
  card.classList.remove('dragging');
  card.setAttribute('aria-grabbed','false');
  [...$('#sortShelf').children].forEach(item => item.classList.remove('drop-before','drop-after'));
  sortDrag = null;
}

function moveSortByKeyboard(event,index) {
  if (sortLocked || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const target = index + (event.key === 'ArrowRight' ? 1 : -1);
  if (target < 0 || target >= sortOrder.length) return;
  const [book] = sortOrder.splice(index,1);
  sortOrder.splice(target,0,book);
  $('#sortFeedback').textContent = '';
  renderSortBooks();
  $('#sortShelf').children[target].focus();
}

function checkSort() {
  if (sortLocked) return;
  const correct = [...sortRounds[sortRoundIndex].books].sort(compareCallNumbers);
  if (sortOrder.every((book,index) => book.id === correct[index].id)) {
    sortLocked = true;
    sortDrag = null;
    renderSortBooks();
    $('#sortFeedback').textContent = '';
    $('#sortPassStamp').classList.add('visible');
    $('#checkSort').classList.add('hidden');
    $('#nextSort').textContent = sortRoundIndex === sortRounds.length-1 ? '領取 3 片拼圖' : '下一輪';
    $('#nextSort').classList.remove('hidden');
  } else {
    $('#sortFeedback').textContent = `再看看！${sortRounds[sortRoundIndex].hint}`.replace(/。(?=\S)/g,'。\n');
  }
}

function nextSortRound() {
  if (!sortLocked) return;
  if (sortRoundIndex < sortRounds.length-1) {
    sortRoundIndex++;
    renderSortRound();
  } else {
    awardSecondPuzzle();
    show('reward');
  }
}

let observedNewBookTitle = '';
let observedNewBookThought = '';
let endingStep = 0;

function startNewBooksMission() {
  $('#newBookTitle').value = '';
  $('#newBookThought').value = '';
  $('#newBookFeedback').textContent = '';
  observedNewBookTitle = '';
  observedNewBookThought = '';
  prepareChodaScenes();
  newBooksBackgroundReady.then(() => show('newBooksIntro'));
}

function completeNewBookMission(event) {
  event.preventDefault();
  const title = $('#newBookTitle').value.trim();
  const thought = $('#newBookThought').value.trim();
  if (!title) {
    $('#newBookFeedback').textContent = '先到新書陳列區看看，再輸入一本你看到的新書名稱。';
    $('#newBookTitle').focus();
    return;
  }
  if (!thought) {
    $('#newBookFeedback').textContent = '讀完這本書的封面與封底後，請寫下一個你自己的想法。';
    $('#newBookThought').focus();
    return;
  }
  observedNewBookTitle = title;
  observedNewBookThought = thought;
  $('#newBookFeedback').textContent = '';
  awardThirdPuzzle();
  show('reward');
}

function finishStory() {
  if (placedPieces.size !== 9) return;
  endingStep = 0;
  renderEnding();
  show('ending');
}

function renderEnding() {
  const stage = $('#endingStage');
  const speaker = $('#endingSpeaker');
  const title = $('#endingTitle');
  const dialogue = $('#endingBook');
  const next = $('#endingNext');
  const review = $('#endingReview');
  stage.dataset.phase = ['handover','choda','librarian'][endingStep];
  review.hidden = endingStep !== 2;
  if (endingStep === 0) {
    speaker.textContent = '學生';
    title.textContent = '巧達，這是我們拼好的零食！';
    dialogue.textContent = '';
    next.textContent = '交給巧達';
  } else if (endingStep === 1) {
    speaker.textContent = '巧達';
    title.textContent = '下次再來玩！';
    dialogue.textContent = `你在新書陳列區找到《${observedNewBookTitle}》，\n五誥棧圖書館還有許多好書供你閱覽，\n歡迎下次再來五誥棧圖書館找我玩喔！`;
    next.textContent = '繼續';
  } else {
    speaker.textContent = '館員';
    title.textContent = '準備休館了';
    dialogue.innerHTML = '要休館了，請把平板拿給<strong class="librarian-name">藍琳老師</strong>檢查！';
    $('#endingReviewTitle').textContent = observedNewBookTitle;
    $('#endingReviewThought').textContent = observedNewBookThought;
  }
  next.classList.toggle('hidden', endingStep === 2);
  $('#brandRestart').disabled = endingStep !== 2;
  $('#app').dataset.replayReady = String(endingStep === 2);
}

function advanceEnding() {
  if (endingStep >= 2) return;
  endingStep++;
  renderEnding();
}

let selectedPiece = null;
let awardedPieces = new Set();
let placedPieces = new Set();
let puzzleOrder = [];
let puzzleStage = 1;
let puzzleSvgSerial = 0;
let puzzleAdvanceTimer = null;
const rightTabs = [[1,-1],[-1,1],[1,-1]];
const bottomTabs = [[1,-1,1],[-1,1,-1]];

function horizontalEdge(from,to,y,bulge) {
  const width = to - from;
  if (!bulge) return `L ${to} ${y}`;
  return `L ${from + width*.34} ${y} C ${from + width*.39} ${y} ${from + width*.38} ${y + bulge} ${from + width*.5} ${y + bulge} C ${from + width*.62} ${y + bulge} ${from + width*.61} ${y} ${from + width*.66} ${y} L ${to} ${y}`;
}

function verticalEdge(from,to,x,bulge) {
  const height = to - from;
  if (!bulge) return `L ${x} ${to}`;
  return `L ${x} ${from + height*.34} C ${x} ${from + height*.39} ${x + bulge} ${from + height*.38} ${x + bulge} ${from + height*.5} C ${x + bulge} ${from + height*.62} ${x} ${from + height*.61} ${x} ${from + height*.66} L ${x} ${to}`;
}

function piecePath(index) {
  const row = Math.floor(index / 3);
  const col = index % 3;
  const top = row ? bottomTabs[row-1][col] * 12 : 0;
  const right = col < 2 ? rightTabs[row][col] * 12 : 0;
  const bottom = row < 2 ? bottomTabs[row][col] * 12 : 0;
  const left = col ? rightTabs[row][col-1] * 12 : 0;
  return `M 0 0 ${horizontalEdge(0,100,0,top)} ${verticalEdge(0,100,100,right)} ${horizontalEdge(100,0,100,bottom)} ${verticalEdge(100,0,0,left)} Z`;
}

function pieceSvg(index, outlineOnly = false) {
  const path = piecePath(index);
  const clipId = `pieceClip${++puzzleSvgSerial}`;
  const row = Math.floor(index / 3);
  const col = index % 3;
  const snackHref = (typeof window !== 'undefined' && window.__snackImageHref) || 'assets/snack.webp';
  return `<svg viewBox="-15 -15 130 130" aria-hidden="true" focusable="false"><defs><clipPath id="${clipId}"><path d="${path}"/></clipPath></defs>${outlineOnly ? `<path d="${path}" fill="#efe8f5" stroke="#b79ad0" stroke-width="2.5" stroke-dasharray="5 4"/>` : `<image href="${snackHref}" x="${-col*100}" y="${-row*100}" width="300" height="300" preserveAspectRatio="none" clip-path="url(#${clipId})"/><path d="${path}" fill="none" stroke="#fff8d5" stroke-width="2.6"/>`}</svg>`;
}

function renderPuzzle() {
  const indices = Array.from({length:9},(_,index) => index);
  for (let i=indices.length-1;i>0;i--) {
    const j = Math.floor(Math.random() * (i+1));
    [indices[i],indices[j]] = [indices[j],indices[i]];
  }
  // 不讓第一關恰好又抽到整排最上方，至少有一片位於其他列。
  if (indices.slice(0,3).every(index => index < 3)) [indices[2],indices[3]] = [indices[3],indices[2]];
  puzzleOrder = indices;
  placedPieces = new Set();
  puzzleStage = 1;
  awardedPieces = new Set(indices.slice(0,3));
  renderPuzzleBoard();
}

function awardSecondPuzzle() {
  puzzleStage = 2;
  puzzleOrder.slice(3,6).forEach(index => awardedPieces.add(index));
  renderPuzzleBoard();
}

function awardThirdPuzzle() {
  puzzleStage = 3;
  puzzleOrder.slice(6,9).forEach(index => awardedPieces.add(index));
  renderPuzzleBoard();
}

function renderPuzzleBoard() {
  if (puzzleAdvanceTimer !== null) {
    window.clearTimeout(puzzleAdvanceTimer);
    puzzleAdvanceTimer = null;
  }
  selectedPiece = null;
  const doneBtn = $('#puzzleDone');
  if (doneBtn) {
    doneBtn.classList.add('hidden');
    doneBtn.disabled = true;
  }
  const board = $('#puzzleBoard');
  const tray = $('#puzzleTray');
  board.replaceChildren();
  tray.replaceChildren();
  board.setAttribute('aria-label',`九片拼圖的拼圖板，目前已取得 ${puzzleStage*3} 片`);
  tray.setAttribute('aria-label',`已取得、尚未放好的拼圖`);
  $('#puzzleMessage').textContent = '點選拼圖，或拖到九宮格的正確位置。';
  for (let index = 0; index < 9; index++) {
    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'puzzle-slot';
    slot.dataset.index = String(index);
    slot.setAttribute('aria-label', placedPieces.has(index) ? `第 ${index+1} 個拼圖位置，已放好` : awardedPieces.has(index) ? `第 ${index+1} 個拼圖位置` : `第 ${index+1} 個拼圖位置，尚未取得`);
    if (placedPieces.has(index)) slot.classList.add('placed');
    slot.innerHTML = pieceSvg(index,!placedPieces.has(index));
    slot.addEventListener('click', () => placePiece(index));
    board.append(slot);
  }
  puzzleOrder.filter(index => awardedPieces.has(index) && !placedPieces.has(index)).forEach(index => {
    const piece = document.createElement('button');
    piece.type = 'button';
    piece.className = 'puzzle-piece';
    piece.dataset.index = String(index);
    piece.setAttribute('aria-label', `拼圖第 ${index+1} 片，可點選後選位置，也可拖到九宮格`);
    piece.innerHTML = pieceSvg(index);
    let drag = null;
    let suppressClick = false;
    piece.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      drag = {pointerId:event.pointerId,x:event.clientX,y:event.clientY,moved:false};
      piece.setPointerCapture?.(event.pointerId);
    });
    piece.addEventListener('pointermove', event => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (Math.hypot(dx,dy) < 8 && !drag.moved) return;
      drag.moved = true;
      piece.classList.add('dragging');
      piece.style.transform = `translate(${dx}px,${dy}px)`;
    });
    piece.addEventListener('pointerup', event => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const moved = drag.moved;
      drag = null;
      piece.style.pointerEvents = 'none';
      const slot = moved ? document.elementFromPoint(event.clientX,event.clientY)?.closest('.puzzle-slot') : null;
      piece.style.pointerEvents = '';
      piece.style.transform = '';
      piece.classList.remove('dragging');
      if (!moved) return;
      suppressClick = true;
      window.setTimeout(() => { suppressClick = false; }, 350);
      if (slot) {
        selectedPiece = index;
        placePiece(Number(slot.dataset.index));
      }
    });
    piece.addEventListener('pointercancel', () => {
      drag = null;
      piece.style.transform = '';
      piece.classList.remove('dragging');
    });
    piece.addEventListener('click', () => {
      if (suppressClick) return;
      selectedPiece = index;
      document.querySelectorAll('.puzzle-piece').forEach(el => el.classList.toggle('selected',el === piece));
      $('#puzzleMessage').textContent = '請選擇拼圖的位置。';
    });
    tray.append(piece);
  });
}

function placePiece(index) {
  if (!awardedPieces.has(index)) {
    $('#puzzleMessage').textContent = '這片拼圖還沒拿到。';
    return;
  }
  if (selectedPiece === null) {
    $('#puzzleMessage').textContent = '先選一片拼圖。';
    return;
  }
  if (selectedPiece !== index) {
    $('#puzzleMessage').textContent = '再換個位置試試！';
    return;
  }
  const slot = document.querySelector(`.puzzle-slot[data-index="${index}"]`);
  if (slot.classList.contains('placed')) return;
  slot.classList.add('placed');
  slot.innerHTML = pieceSvg(index);
  placedPieces.add(index);
  const usedPiece = document.querySelector(`.puzzle-piece[data-index="${index}"]`);
  if (usedPiece) {
    usedPiece.classList.remove('selected');
    usedPiece.classList.add('placed');
    usedPiece.disabled = true;
    usedPiece.setAttribute('aria-hidden','true');
  }
  selectedPiece = null;
  const count = placedPieces.size;
  const goal = puzzleStage * 3;
  $('#puzzleMessage').textContent = count === goal ? '' : `已放好 ${count} 片。`;
  if (count === goal) {
    const doneBtn = $('#puzzleDone');
    if (doneBtn) {
      doneBtn.classList.remove('hidden');
      doneBtn.disabled = false;
    }
  }
}

function advanceFromPuzzle() {
  const goal = puzzleStage * 3;
  if (placedPieces.size !== goal) return;
  const doneBtn = $('#puzzleDone');
  if (doneBtn) {
    doneBtn.classList.add('hidden');
    doneBtn.disabled = true;
  }
  if (puzzleStage === 1) startCallNumberIntro();
  else if (puzzleStage === 2) startNewBooksMission();
  else finishStory();
}
if (typeof $ === 'function' && $('#puzzleDone')) {
  $('#puzzleDone').addEventListener('click', advanceFromPuzzle);
}
