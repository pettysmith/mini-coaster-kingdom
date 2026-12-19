// Offline: Seite über lokalen Server laden, Service Worker abwarten, Server beenden, neu laden -> Spiel muss starten (auch Startadresse "/")
const chromium=require('@sparticuz/chromium').default||require('@sparticuz/chromium');const puppeteer=require('puppeteer-core');const {spawn}=require('child_process');const path=require('path');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{cwd:path.resolve('..'),stdio:'ignore'});await sleep(800);
 const b=await puppeteer.launch({args:[...chromium.args,'--no-sandbox'],executablePath:await chromium.executablePath(),headless:'shell'});const fail=[],errs=[];
 try{const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));await p.setViewport({width:390,height:844,deviceScaleFactor:1});
  await p.goto('http://127.0.0.1:8765/',{waitUntil:'load'});await p.evaluate(()=>navigator.serviceWorker.ready);await p.reload({waitUntil:'load'});await sleep(500);
  if(!await p.evaluate(()=>!!navigator.serviceWorker.controller))fail.push('Service Worker steuert die Seite nicht');
  srv.kill();await sleep(500);
  for(const u of ['http://127.0.0.1:8765/','http://127.0.0.1:8765/index.html']){let ok=false;try{await p.goto(u,{waitUntil:'load',timeout:8000});await sleep(1200);ok=await p.evaluate(()=>!!(window.__hb&&window.__hb.hits().length))}catch(e){}if(!ok)fail.push('offline nicht gestartet: '+u)}
  const t=await p.evaluate(()=>document.body.innerText.trim());if(t)fail.push('Text im Interface: '+t.slice(0,60));
 }finally{srv.kill();await b.close()}
 console.log('Offline:',fail.join('; ')||'Spiel startet ohne Netz','| errors',errs.join('|')||'none');process.exit(fail.length||errs.length?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
