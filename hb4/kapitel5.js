// Kapitel 5 (Nachtpark): Level, in denen sich die Strecke kreuzen muss. Aufruf: node kapitel5.js [k5-3 …], danach node addsols.js
// Zufallsweg mit Pflicht-Kreuzung, dann Hindernisse, Flaggen und Löserlauf wie in phase2.js.
const HB=require('./logic.js'),fs=require('fs'),LAY=require('./layouts.js'),V=require('./varianz.js');
const FILE='levels.json',LV=JSON.parse(fs.readFileSync(FILE)),D4=HB.DV,key=(i,j)=>i+','+j;
// id: [Name, Grundriss, Gruppe, Pflicht-Teile, Hindernis, Flaggen, min, max, Looping erlaubt, Streckenfarbe]
const PLAN={
 'k5-1':['Laternenweg','P2','teens','','Teich2',0,13,17,0,'blue'],
 'k5-2':['Unter der Brücke','P2','teens','','L',1,13,17,0,'red'],
 'k5-3':['Glühwürmchen','P6','teens','H','Zeile',1,14,19,0,'green'],
 'k5-4':['Sternschnuppe','P7','fans','V','Zickzack',1,14,19,1,'blue'],
 'k5-5':['Mondlicht','P6','fans','C','L',2,15,20,1,'orange'],
 'k5-6':['Mitternachtszug','P7','fans','CV','Zeile',2,16,22,1,'red']};
function walk(R,base,p){const [,,grp,must,,,min,max,loop]=p,kinds=['G','L','R','A','B'].concat(loop?['P']:[],must.split('')).filter(Boolean),inv={};kinds.forEach(k=>inv[k]='PCHVW'.includes(k)?2:14);
  const run=HB.newRun(Object.assign({},base,{blocked:[],inv,groups:[grp],flags:[],cross:true})),ex=[run.exit.i,run.exit.j];let nodes=0,found=null;
  (function go(){if(found||nodes++>9000)return;
    if(HB.ready(run)){if(run.placed<min)return;const s=run.hist.map(h=>h.kind).join('');if(must.split('').some(k=>!s.includes(k)))return;const j=HB.judge(run);if(j.success&&j.centered)found=s;return}
    if(run.placed>=max)return;const h=run.head,nx=[h.i+D4[h.dir][0],h.j+D4[h.dir][1]],left=max-run.placed,x=run.track.some(q=>q.cross);
    if(left<Math.abs(nx[0]-ex[0])+Math.abs(nx[1]-ex[1])||h.z>left)return;
    // ohne Kreuzung: erst nach Süden, dann zurück zu einer hohen Geraden
    if(!x){const up=run.track.filter(q=>q.type==='G'&&q.z0>=3&&!q.ret);if(run.placed>3&&!up.length)return;if(up.length&&run.placed>5&&Math.min(...up.map(q=>Math.abs(q.i-h.i)+Math.abs(q.j-h.j)))>left-4)return}
    const ks=kinds.slice();for(let i=ks.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[ks[i],ks[j]]=[ks[j],ks[i]]}
    const front=k=>{ks.splice(ks.indexOf(k),1);ks.unshift(k)};if(run.placed===0&&R()<.8)front('G');must.split('').forEach(m=>{if(m&&run.hist.every(q=>q.kind!==m)&&R()<.4)front(m)});
    const c=HB.ghost(run,'G');if(c.valid&&c.cross&&!c.stall)front('G');
    for(const k of ks){const g=HB.ghost(run,k);if(!g.valid||g.stall)continue;HB.place(run,g);go();if(found)return;HB.undo(run)}})();return found}
const used=new Set();
function make(id,seed0){const p=PLAN[id],[name,P,grp,must,shape,nf,min,,,col]=p,base=LAY[P],t0=Date.now();
  for(let s=seed0;Date.now()-t0<120000;s++){const R=HB.mulberry32(s),seq=walk(R,base,p);if(!seq||used.has(seq))continue;
    const path=new Set();V.tilesOf(Object.assign({},base,{blocked:[],inv:V.invOf(seq),groups:[grp],flags:[],cross:true}),seq).forEach(t=>path.add(key(t[0],t[1])));
    const taken=new Set();let blocked=[],ok=true;for(const sh of [shape,'Teich2']){const c=V.placeShape(R,V.SHAPES[sh],base,path,taken);if(!c){ok=false;break}c.forEach(t=>taken.add(key(t[0],t[1])));blocked=blocked.concat(c)}if(!ok)continue;
    const inv=V.invOf(seq);['G',R()<.5?'L':'R'].forEach(k=>inv[k]=(inv[k]||0)+1);if(Object.keys(inv).length>8)continue;
    const l=Object.assign({},base,{groups:[grp],blocked,inv,flags:[],cross:true});
    if(nf){const f=V.pickFlags(l,seq,nf,V.reserved(base));if(f.length<nf)continue;l.flags=f}
    const r=HB.solve(l,151,300000),c=r.sols.filter(q=>q.centered).sort((a,b)=>a.placed-b.placed);
    if(process.env.V)console.log(id,s,seq,r.sols.length,c.length,r.nodes);
    if(c.length<4||r.sols.length>150)continue;const best=c[0];if(must.split('').some(m=>m&&!best.seq.includes(m))||best.placed<min-1||used.has(best.seq))continue;
    used.add(best.seq);l.par=best.placed;delete l.name;console.log(id,name,P,'Saat',s,'Lösungen',r.sols.length,'zentriert',c.length,'Par',l.par,best.seq,JSON.stringify(l.inv),((Date.now()-t0)/1000).toFixed(0)+' s');console.log(V.board(l,best.seq));
    return Object.assign(l,{id,name,theme:'meadow',style:'B1',trackCol:col,chapter:5,tod:'nacht'})}
  console.log(id,'KEINE Variante gefunden');return null}
const only=process.argv.slice(2),out=LV.filter(l=>l.chapter<5||(only.length&&!only.includes(l.id)));out.filter(l=>l.chapter===5).forEach(l=>used.add((l.sols||[''])[0]));
Object.keys(PLAN).filter(id=>!only.length||only.includes(id)).forEach((id,k)=>{const l=make(id,5000+1000*Object.keys(PLAN).indexOf(id));if(l)out.push(l)});
out.sort((a,b)=>LV.findIndex(x=>x.id===a.id)-LV.findIndex(x=>x.id===b.id)&&a.id.localeCompare(b.id));
if(!process.env.DRY)fs.writeFileSync(FILE,JSON.stringify(out));
