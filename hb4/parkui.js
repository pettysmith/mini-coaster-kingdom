// Oberfläche von „Mein Park“ (läuft im Gültigkeitsbereich von template.html)
function parkLevel(){const st=totalStars(),b=LEVELS[HBP.hat(st,'bahn')?2:0];return Object.assign({},b,{id:'park',name:'Mein Park',park:true,n:10,blocked:[],flags:[],trackCol:'red',objekte:HBP.objekte(st),weg:8})}
function openPark(){
  parkAlt={LEVEL,run,mode,hintUsed};LEVEL=parkLevel();init();
  for(const k of LEVEL.sols[0]){const q=HB.ghost(run,k);if(q.valid)HB.place(run,q)}
  path=HBR.buildPath(run,false);ridePath=HBR.buildPath(run,true);rideSpan=pieceSpans(ridePath);swing=null;stallS=null;mode='park';overlay=null;rideS=ridePath.startS;cars=[rideS,rideS-.38,rideS-.76];cam=parkCam();
}
function parkCam(){const p=HBR.proj(L)(4.6,5.6,0);return{x:p[0],y:p[1]}}
function closePark(){const a=parkAlt;parkAlt=null;LEVEL=a.LEVEL;init();if(a.mode==='build'){run=a.run;path=HBR.buildPath(run,false);hintUsed=a.hintUsed;cam=focus()}overlay='menu'}
function parkWin(){
  const b=lay.bw,st=totalStars(),nz=HBP.naechstes(st);ui.win(b.x,b.y,b.w,b.h,'Mein Park');
  star(b.x+7,b.y+17,true);T(b.x+24,b.y+19,st+' von '+LEVELS.length*3+' Sternen',C.txt);
  const vor=HBP.frei(st).slice(-1)[0],a=vor?vor.ab:0,bw=b.w-14;ui.inset(b.x+7,b.y+32,bw,9);ui.fr(b.x+9,b.y+34,nz?Math.round((bw-4)*(st-a)/(nz.ab-a)):bw-4,5,C.yel);
  T(b.x+7,b.y+45,nz?'Noch '+(nz.ab-st)+(nz.ab-st===1?' Stern: ':' Sterne: ')+nz.name:'Alles ist freigeschaltet.',C.txt);
  T(b.x+7,b.y+61,'Wagenfarbe',C.txt);const an=HBP.farbe(st,saved.wagen).id;
  HBP.FARBEN.forEach((f,k)=>{const ok=st>=f.ab,x=b.x+7+k*36;ui.btn('wf'+f.id,x,b.y+72,33,26,{sel:an===f.id,disabled:!ok,fn:()=>{saved.wagen=f.id;store.set('hb4',saved);HBR.setCar(f.c)},draw:(x2,y2)=>{
    ui.fr(x2+7,y2+9,19,8,f.c[3]);ui.fr(x2+8,y2+10,17,5,ok?f.c[0]:'#6B5A55');ui.fr(x2+22,y2+11,2,2,ok?f.c[2]:'#8A7A75');ui.fr(x2+9,y2+17,3,3,C.ink);ui.fr(x2+21,y2+17,3,3,C.ink);if(!ok)T(x2+Math.floor((33-HBUI.textW(String(f.ab)))/2),y2+9,String(f.ab),C.txt,C.ink)}})});
  const hb=Math.floor((b.w-13)/2);
  ui.btn('pziele',b.x+5,b.y+b.h-26,hb,21,{fn:()=>{overlay='ziele'},draw:(x2,y2)=>{T(x2+Math.floor((hb-HBUI.textW('Übersicht'))/2),y2+6,'Übersicht',C.txt)}});
  ui.btn('pzu',b.x+8+hb,b.y+b.h-26,hb,21,{fn:closePark,draw:(x2,y2)=>{T(x2+Math.floor((hb-HBUI.textW('Menü'))/2),y2+6,'Menü',C.txt)}});
}
function zieleWin(){
  const st=totalStars(),w=Math.min(176,Wu-10),zh=Math.min(15,Math.floor((Hu-70)/HBP.ZIELE.length)),h=18+HBP.ZIELE.length*zh+24,x=Math.floor((Wu-w)/2),y=Math.max(18,Math.floor((Hu-h)/2));ui.win(x,y,w,h,'Das schaltest du frei');
  HBP.ZIELE.forEach((z,k)=>{const yy=y+17+k*zh,ok=st>=z.ab;T(x+8,yy,z.name,ok?C.yel:'#B89A90');const s=ok?'da':String(z.ab);T(x+w-22-HBUI.textW(s),yy,s,ok?C.yel:C.txt);if(!ok)ui.fr(x+w-17,yy+3,5,5,C.yel);else{ui.line(x+w-17,yy+5,x+w-15,yy+7,'#9BE08A');ui.line(x+w-15,yy+7,x+w-11,yy+3,'#9BE08A')}});
  ui.btn('zzu',x+w-52,y+h-19,46,15,{fn:()=>{overlay=null},draw:(x2,y2)=>{T(x2+8,y2+4,'Zurück',C.txt)}});
}
// Feuerwerk über dem Park, sobald alle Sterne geholt sind
function parkTick(dt){if(mode!=='park'||!HBP.hat(totalStars(),'feuerwerk')||(feuerT-=dt)>0)return;feuerT=.9+Math.random()*1.4;const p=HBR.proj(L)(1+Math.random()*6,1+Math.random()*3,0);HBFX.feuer(p[0],p[1]-70-Math.random()*50)}
