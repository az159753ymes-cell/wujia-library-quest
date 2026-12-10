// 在本機預覽與 Chrome DevTools 開啟時執行：node tests/tablet-browser.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const browserUrl = 'http://127.0.0.1:9229';
const pageUrl = 'http://127.0.0.1:4174/';
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function main() {
  const target = await fetch(`${browserUrl}/json/new?${encodeURIComponent(pageUrl)}`, {method:'PUT'}).then(response => response.json());
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let serial = 0;
  const pending = new Map();
  ws.onmessage = ({data}) => {
    const message = JSON.parse(data);
    if (!message.id || !pending.has(message.id)) return;
    const {resolve,reject} = pending.get(message.id);
    pending.delete(message.id);
    message.error ? reject(new Error(message.error.message)) : resolve(message.result);
  };
  const send = (method, params={}) => new Promise((resolve,reject) => {
    const id = ++serial;
    pending.set(id,{resolve,reject});
    ws.send(JSON.stringify({id,method,params}));
  });
  const evaluate = async expression => {
    const result = await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };
  const metrics = () => evaluate(`(() => {
    const app = document.querySelector('#app'), header = document.querySelector('.topbar');
    const screen = document.querySelector('.screen.active');
    const title = document.querySelector('.brand');
    const box = document.querySelector('#storyDialogue');
    const rect = el => { const r=el.getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom,right:r.right}; };
    return {screen:screen.id,viewport:{width:innerWidth,height:innerHeight},doc:{height:document.scrollingElement.scrollHeight,client:document.scrollingElement.clientHeight,scrollY},app:rect(app),headerDisplay:getComputedStyle(header).display,title:rect(title),box:rect(box),librarian:rect(document.querySelector('.story-librarian')),student:rect(document.querySelector('.story-student')),arrivalLibrarian:rect(document.querySelector('.arrival-librarian')),arrivalStudent:rect(document.querySelector('.arrival-student')),tail:getComputedStyle(box,'::after').content,studentOpacity:getComputedStyle(document.querySelector('.arrival-student')).opacity,librarianOpacity:getComputedStyle(document.querySelector('.arrival-librarian')).opacity};
  })()`);
  const capture = async name => {
    const {data} = await send('Page.captureScreenshot',{format:'png'});
    const folder = path.join(__dirname,'..','backups');
    fs.mkdirSync(folder,{recursive:true});
    fs.writeFileSync(path.join(folder,name),Buffer.from(data,'base64'));
  };
  try {
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
    for (const [width,height] of [[768,900],[800,1100],[1024,700],[1194,834]]) {
      await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:true,screenWidth:width,screenHeight:height});
      await send('Page.navigate',{url:pageUrl});
      await wait(500);
      let state = await metrics();
      assert.equal(state.screen,'entrance');
      assert.equal(state.headerDisplay,'flex');
      assert.ok(state.title.y >= 0 && state.title.bottom <= height,`館名裁切：${width}×${height} ${JSON.stringify(state.title)}`);
      assert.equal(state.doc.height,state.doc.client,`門口可縱向捲動：${width}×${height}`);
      assert.equal(state.doc.scrollY,0,`門口頁面位移：${width}×${height}`);
      assert.ok(state.app.y>=0 && state.app.bottom<=height && state.app.height>=height-1,`畫布未填滿可見範圍：${width}×${height}`);
      if (width===768 || width===1024) await capture(`preview-entrance-${width}.png`);
      await evaluate(`document.querySelector('#enterLibrary').click()`);
      await wait(900);
      state = await metrics();
      assert.equal(state.screen,'arrival');
      assert.equal(state.headerDisplay,'none');
      assert.equal(state.studentOpacity,'0','學生應等館員現身後才出現');
      await wait(2750);
      state = await metrics();
      assert.ok(Number(state.studentOpacity)>0.9,'學生應在進入對話前出現');
      for (const figure of [state.arrivalLibrarian,state.arrivalStudent]) assert.ok(figure.y>=0 && figure.bottom<=height,`入場人物裁切：${width}×${height} ${JSON.stringify(figure)}`);
      await wait(250);
      state = await metrics();
      assert.equal(state.screen,'story');
      assert.notEqual(state.tail,'none');
      if (width===768 || width===1024) await capture(`preview-story-${width}.png`);
      for (let turn=0;turn<6;turn++) {
        state = await metrics();
        assert.equal(state.doc.height,state.doc.client,`對話可縱向捲動：${width}×${height}`);
        assert.ok(state.box.x >= -1 && state.box.right <= width+1 && state.box.y >= -1 && state.box.bottom <= height+1,`對話框裁切：${width}×${height} 第 ${turn+1} 段 ${JSON.stringify(state.box)}`);
        const boxOverlap = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.y, b.y));
        for (const figure of [state.librarian, state.student]) {
          assert.ok(figure.y >= 0 && figure.bottom <= height, `對話人物裁切：${width}×${height} 第 ${turn + 1} 段 ${JSON.stringify(figure)}`);
        }
        const libDressTop = state.librarian.bottom - state.librarian.height * 0.36;
        const libParts = [
          { x: state.librarian.x, y: state.librarian.y, right: state.librarian.x + state.librarian.width * 0.74, bottom: libDressTop },
          { x: state.librarian.x, y: libDressTop, right: state.librarian.right, bottom: state.librarian.bottom }
        ];
        for (const region of [...libParts, state.student]) {
          assert.equal(boxOverlap(state.box, region), 0, `對話框蓋住人物：${width}×${height} 第 ${turn + 1} 段`);
        }
        const wrapCheck = await evaluate(`(() => {
          const h1 = document.querySelector('#storyTitle');
          const p = document.querySelector('#storyText');
          const h1Line = parseFloat(getComputedStyle(h1).lineHeight);
          const pLine = parseFloat(getComputedStyle(p).lineHeight);
          const expectedLines = p.textContent.split('\\n').length;
          return {
            titleLines: Math.round(h1.getBoundingClientRect().height / h1Line),
            textLines: Math.round(p.getBoundingClientRect().height / pLine),
            expectedLines
          };
        })()`);
        assert.equal(wrapCheck.titleLines, 1, `對話標題不可自動換行：${width}×${height} 第 ${turn + 1} 段`);
        assert.equal(wrapCheck.textLines, wrapCheck.expectedLines, `對話內文不可自動換行：${width}×${height} 第 ${turn + 1} 段`);
        if (turn===4 && (width===768 || width===1024)) await capture(`preview-story-long-${width}.png`);
        if (turn<5) await evaluate(`document.querySelector('#storyNext').click()`);
      }
      await evaluate(`renderPuzzle();show('reward')`);
      const reward = await evaluate(`(() => {
        const rect=el=>{const r=el.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}};
        return {card:rect(document.querySelector('#reward .reward-card')),board:rect(document.querySelector('#puzzleBoard')),pieces:[...document.querySelectorAll('.puzzle-tray .puzzle-piece')].map(el=>({index:Number(el.dataset.index),rect:rect(el)}))};
      })()`);
      assert.ok(Math.abs(reward.card.x+reward.card.width/2-width/2)<2,`拼圖框未置中：${width}×${height}`);
      assert.ok(Math.abs(reward.card.y+reward.card.height/2-height/2)<2,`拼圖框未垂直置中：${width}×${height}`);
      assert.ok(reward.pieces.every(piece=>piece.rect.y>=reward.board.y+reward.board.height),`拼圖片不在九宮格下方：${width}×${height}`);
      if (width===768 || width===1024) await capture(`preview-puzzle-${width}.png`);
      const placementOrder=width===768?[2,0,1]:width===800?[1,2,0]:width===1024?[0,1,2]:[2,1,0];
      for (const position of placementOrder) {
        const index=reward.pieces[position].index;
        await evaluate(`document.querySelector('.puzzle-piece[data-index="${index}"]').click();placePiece(${index})`);
        const positions=await evaluate(`([...document.querySelectorAll('.puzzle-tray .puzzle-piece')].map(el=>({index:Number(el.dataset.index),x:el.getBoundingClientRect().x,y:el.getBoundingClientRect().y,visibility:getComputedStyle(el).visibility})))`);
        for (let other=0;other<3;other++) if (positions[other].visibility!=='hidden') assert.deepEqual([positions[other].x,positions[other].y],[reward.pieces[other].rect.x,reward.pieces[other].rect.y],`放置拼圖後其他拼圖片移位：${width}×${height}`);
        assert.equal(positions[position].visibility,'hidden');
      }
      await wait(300);
      assert.equal((await metrics()).screen,'reward','三片放好後不應自動跳頁');
      assert.equal(await evaluate(`document.querySelector('#puzzleDone').classList.contains('hidden')`),false,'三片放好後應顯示拼好了按鈕');
      assert.equal(await evaluate(`document.querySelector('#puzzleDone').textContent`),'拼好了！');
      await evaluate(`document.querySelector('#puzzleDone').click()`);
      assert.equal((await metrics()).screen,'sortIntro','點按拼好了後應進入下一關');
      const tapPoint=await evaluate(`(() => {const r=document.querySelector('#sortIntroNext').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);
      await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[tapPoint]});
      await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      await wait(100);
      assert.equal(await evaluate(`document.querySelector('#sortIntroProgress').textContent`),'2／7','繼續聽應點一次前進一段');
      await wait(400);
      assert.equal(await evaluate(`document.querySelector('#sortIntroProgress').textContent`),'2／7','觸控後不應重複前進');
      await evaluate(`show('sortLesson')`);
      assert.equal(await evaluate(`document.querySelector('#sortVideo').controls`),false,'影片不可顯示原生控制列');
      assert.equal(await evaluate(`document.querySelector('#replaySortVideo').disabled`),true,'影片未看完前不可重播');
      if (width===768) {
        await wait(2300);
        assert.equal(await evaluate(`document.querySelector('#sortVideo').paused`),false,'影片應在約 2 秒後自行播放');
        await capture('preview-sort-video-768.png');
      }
      const videoActions=await evaluate(`(() => {
        document.querySelector('#sortVideo').onended();
        const replay=document.querySelector('#replaySortVideo');
        const start=document.querySelector('#startSortGame');
        const left=replay.getBoundingClientRect(),right=start.getBoundingClientRect();
        return {replayDisabled:replay.disabled,startDisabled:start.disabled,replayRight:left.right,startLeft:right.left,visibleBottom:Math.max(left.bottom,right.bottom)};
      })()`);
      assert.equal(videoActions.replayDisabled,false,'影片播完後應可重播');
      assert.equal(videoActions.startDisabled,false,'影片播完後應可開始挑戰');
      assert.ok(videoActions.replayRight<videoActions.startLeft,'重播按鈕應位於開始按鈕左側');
      assert.ok(videoActions.visibleBottom<=height,'影片按鈕應完整顯示於平板內');
      if (width===768) {
        await wait(450);
        await capture('preview-sort-video-actions-768.png');
        await evaluate(`document.querySelector('#replaySortVideo').click()`);
        assert.equal(await evaluate(`document.querySelector('#sortVideo').paused`),false,'重播應從頭播放影片');
        assert.equal(await evaluate(`document.querySelector('#startSortGame').disabled`),true,'重播期間應收起挑戰按鈕');
        await evaluate(`document.querySelector('#sortVideo').onended()`);
        assert.equal(await evaluate(`document.querySelector('#startSortGame').disabled`),false,'重播結束後應能開始挑戰');
      }
      await evaluate(`startSortGame()`);
      const tapSortButton = async id => {
        const point=await evaluate(`(() => {const r=document.querySelector('#${id}').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);
        await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
        await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        await wait(80);
      };
      for (let round=0;round<3;round++) {
        assert.equal(await evaluate(`document.querySelector('#sortInstruction').textContent`),'先依第一行的分類號，從小到大排好。');
        await evaluate(`sortOrder=[...sortRounds[sortRoundIndex].books].sort(compareCallNumbers);renderSortBooks()`);
        await tapSortButton('checkSort');
        assert.equal(await evaluate(`document.querySelector('#sortPassStamp').classList.contains('visible')`),true,`第 ${round+1} 輪確認順序需點一次通過`);
        assert.equal(await evaluate(`document.querySelector('#nextSort').classList.contains('hidden')`),false);
        await tapSortButton('nextSort');
        if (round<2) assert.equal(await evaluate(`sortRoundIndex`),round+1,`第 ${round+1} 輪下一輪需點一次生效`);
      }
      assert.equal((await metrics()).screen,'reward','領取拼圖需點一次生效');
      assert.equal(await evaluate(`document.querySelector('#nextSort').textContent`),'領取 3 片拼圖');
      const newBooksScreen=await evaluate(`new Promise(resolve=>{startNewBooksMission();setTimeout(()=>resolve(document.querySelector('.screen.active').id),0)})`);
      assert.equal(newBooksScreen,'newBooksIntro');
      await evaluate(`observedNewBookTitle='新書';endingStep=1;renderEnding();show('ending')`);
      const endingBox=await evaluate(`(() => {const r=document.querySelector('#ending .ending-dialogue').getBoundingClientRect();return {left:r.left,right:r.right,width:r.width,top:r.top,bottom:r.bottom}})()`);
      assert.ok(endingBox.width<=520 && endingBox.left>=0 && endingBox.right<=width && endingBox.bottom<=height,`結局對話框應縮窄且不裁切：${width}×${height}`);
      if (width===768 || width===1024) await capture(`preview-ending-choda-${width}.png`);
      const clippedControls = await evaluate(`(() => {
        const ids=['rules','game','dialogue','missionIntro','quiz','reward','sortIntro','sortLesson','sortGame','newBooksIntro','newBooksGame','ending'];
        return ids.flatMap(id => {
          show(id);
          const scrollIssue = document.scrollingElement.scrollHeight > document.scrollingElement.clientHeight ? [id+':page-scroll'] : [];
          return scrollIssue.concat([...document.querySelectorAll('#'+id+' button,#'+id+' input')].filter(el => {
            if (!el.getClientRects().length) return false;
            const r=el.getBoundingClientRect();
            return r.top < -1 || r.bottom > innerHeight+1 || r.left < -1 || r.right > innerWidth+1;
          }).map(el => id+':'+(el.id||el.className)));
        });
      })()`);
      assert.deepEqual(clippedControls,[],`操作元件被裁切：${width}×${height}`);
      await evaluate(`endingStep=2;renderEnding();show('ending')`);
      state = await metrics();
      assert.equal(state.headerDisplay,'flex','館員宣布休館後應顯示重新開始的館名');
      assert.ok(state.title.y >= 0 && state.title.bottom <= height);
      console.log(`PASS ${width}×${height}: 開場、對話、拼圖固定格位與單次觸控`);
    }
  } finally {
    ws.close();
    await fetch(`${browserUrl}/json/close/${target.id}`);
  }
}

main().catch(error => {console.error(error);process.exitCode=1;});
