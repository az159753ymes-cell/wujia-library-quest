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
    return {screen:screen.id,viewport:{width:innerWidth,height:innerHeight},doc:{height:document.scrollingElement.scrollHeight,client:document.scrollingElement.clientHeight},app:rect(app),headerDisplay:getComputedStyle(header).display,title:rect(title),box:rect(box),tail:getComputedStyle(box,'::after').content,studentOpacity:getComputedStyle(document.querySelector('.arrival-student')).opacity,librarianOpacity:getComputedStyle(document.querySelector('.arrival-librarian')).opacity};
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
      await wait(250);
      state = await metrics();
      assert.equal(state.screen,'story');
      assert.notEqual(state.tail,'none');
      if (width===768 || width===1024) await capture(`preview-story-${width}.png`);
      for (let turn=0;turn<6;turn++) {
        state = await metrics();
        assert.equal(state.doc.height,state.doc.client,`對話可縱向捲動：${width}×${height}`);
        assert.ok(state.box.x >= -1 && state.box.right <= width+1 && state.box.y >= -1 && state.box.bottom <= height+1,`對話框裁切：${width}×${height} 第 ${turn+1} 段 ${JSON.stringify(state.box)}`);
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
      await wait(1350);
      assert.equal((await metrics()).screen,'sortIntro','三片放好後應自動進入下一關');
      const tapPoint=await evaluate(`(() => {const r=document.querySelector('#sortIntroNext').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);
      await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[tapPoint]});
      await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      await wait(100);
      assert.equal(await evaluate(`document.querySelector('#sortIntroProgress').textContent`),'2／7','繼續聽應點一次前進一段');
      await wait(400);
      assert.equal(await evaluate(`document.querySelector('#sortIntroProgress').textContent`),'2／7','觸控後不應重複前進');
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
