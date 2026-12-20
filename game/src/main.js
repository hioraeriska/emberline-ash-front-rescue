// EMBERLINE — ash-front rescue flying boats. 10 sorties, 4 aircraft,
// 21 refits, 24 medals. Chase + cockpit flight over a volcanic archipelago.
import { AIRCRAFT, SORTIES, REFITS, MEDALS, RADIO } from './missions.js';
import { drawSky, drawVolcano, drawSea, drawIsland, drawRunway, drawRings, drawEmbers, drawRafts } from './world.js';
import { drawBoat, drawCockpit } from './aircraft.js';
import { panel, bar, wrap, drawTopBar, drawMissionCard, drawRightStack, drawTapes, drawGauges, drawRadioDecision, drawFooter } from './hud.js';
import { bindInput, held, mouse } from './input.js';
import { startAudio, engineNote, blip, toggleMute } from './audio.js';

const cv=document.getElementById('game'), c=cv.getContext('2d');
const W=1280,H=720;
document.getElementById('boot').remove();
const q=new URLSearchParams(location.search);
const shot=q.get('shot'); // cover | cockpit | hangar | debrief (deterministic renders)

const S={
  mode: shot==='hangar'?'hangar':shot==='debrief'?'debrief':'fly',
  cockpit: shot==='cockpit',
  plane:AIRCRAFT[0], planeIdx:0, sortie:SORTIES[2],
  speed:118, alt:1840, hdg:268, vsi:-4, rpm:21.5, map:36, oil:88,
  fuel:41, hull:78, water:64, flap:46, bingo:6,
  gates:3, souls:8, score:18450, mult:2.4, wind:14,
  ashClock:'07:42', bank:-0.10, pitch:0, throttle:0.72, scroll:0,
  paused:!!shot, t: shot?14.2:0, radioIdx:2, msg:'', msgT:0, winch:false,
};
function fmtClock(sec){ const m=Math.floor(sec/60), s=Math.floor(sec%60);
  return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0'); }
let ashSec=462;

function scene(t){
  drawSky(c,W,H,t,0.65);
  drawVolcano(c,W,H,t);
  drawSea(c,W,H,t,S.scroll);
  drawIsland(c,W*0.20,H*0.66,150,'TUMBAGA','#3f7a4d');
  drawIsland(c,W*0.86,H*0.64,118,'PAKU ROCK','#5d6e5a');
  drawIsland(c,W*0.36,H*0.80,96,'SELAT PANAS','#2f6e6a');
  drawRunway(c,W,H,t);
  drawRings(c,W,H,t,S.gates>0?1:0);
  drawRafts(c,W,H,t);
}
function drawFly(t){
  scene(t);
  if(S.cockpit){
    drawCockpit(c,W,H,t,S);
  }else{
    drawBoat(c,W/2,H*0.47,1.18,S.bank,t,S.plane.paint,S.plane.trim,{smoke:S.flap<60,winch:S.winch});
  }
  drawEmbers(c,W,H,t,80);
  drawTopBar(c,W,S);
  drawMissionCard(c,S);
  drawRightStack(c,W,S);
  drawTapes(c,W,H,S);
  drawGauges(c,W,H,S);
  drawRadioDecision(c,W,H,S,RADIO.slice(S.radioIdx,S.radioIdx+3));
  drawFooter(c,W,H);
  // title stamp on cover
  if(!S.cockpit){
  c.textAlign='left'; c.fillStyle='rgba(255,233,196,0.97)';
  c.font='900 44px system-ui'; c.fillText('EMBERLINE',24,H-252);
  c.font='700 16px system-ui'; c.fillStyle='#ffb36b';
  c.fillText('ASH-FRONT RESCUE FLYING BOATS · 10 SORTIES · 4 AIRCRAFT · 21 REFITS · 24 MEDALS',24,H-226); }
  if(S.msg && S.msgT>0){ panel(c,W/2-260,H*0.20,520,44);
    c.fillStyle='#ffd76b'; c.font='800 18px system-ui'; c.textAlign='center';
    c.fillText(S.msg,W/2,H*0.20+29); }
  if(S.paused && !shot){ c.fillStyle='rgba(0,0,0,0.45)'; c.fillRect(0,0,W,H);
    c.fillStyle='#ffe9c4'; c.font='900 54px system-ui'; c.textAlign='center';
    c.fillText('PAUSED',W/2,H/2); }
}
function drawHangar(t){
  drawSky(c,W,H,t,0.35); drawSea(c,W,H,t,0);
  drawIsland(c,W*0.5,H*0.72,300,'TUMBAGA LAGOON BASE','#3f7a4d');
  c.fillStyle='rgba(14,10,12,0.72)'; c.fillRect(0,0,W,H);
  c.textAlign='left'; c.fillStyle='#ffe9c4'; c.font='900 46px system-ui';
  c.fillText('EMBERLINE — HANGAR',36,64);
  c.font='700 17px system-ui'; c.fillStyle='#ffb36b';
  c.fillText('10 SORTIES · 4 AIRCRAFT · 21 REFITS · 24 MEDALS · ASH FRONT IN '+S.ashClock,36,92);
  // aircraft cards
  AIRCRAFT.forEach((p,i)=>{
    const x=36+i*308,y=116;
    panel(c,x,y,292,300,(i===S.planeIdx?'▶ ':'')+p.name);
    drawBoat(c,x+146,y+128,0.42,0,t+i,p.paint,p.trim,{});
    c.fillStyle='#ffe9c4'; c.font='600 13px system-ui'; c.textAlign='left';
    c.fillText(p.role,x+14,y+212);
    bar(c,x+14,y+238,264,p.hull/150,'#78ffaa','HULL',p.hull);
    bar(c,x+14,y+264,264,p.tank/160,'#ffd76b','TANK',p.tank+' gal');
    bar(c,x+14,y+290,264,p.speed/1.25,'#6ec6e8','SPEED','×'+p.speed.toFixed(2));
  });
  // sortie list + refits + medals
  panel(c,36,432,560,252,'CAMPAIGN — 10 SORTIES');
  SORTIES.forEach((s,i)=>{
    const y=466+i*21, done=i<2, cur=i===2;
    c.fillStyle=cur?'#ffd76b':done?'#78ffaa':'#ffe9c4'; c.font=(cur?'800':'600')+' 13px system-ui'; c.textAlign='left';
    c.fillText((done?'✓ ':cur?'▶ ':'  ')+s.n+'. '+s.name,48,y);
    c.textAlign='right'; c.fillText(s.reward.toLocaleString()+' cr',584,y); c.textAlign='left';
  });
  panel(c,612,432,632,150,'REFITS FITTED — 14 / 21');
  REFITS.forEach((r,i)=>{
    const x=624+(i%3)*208, y=462+Math.floor(i/3)*19;
    c.fillStyle=i<14?'#b9f2cd':'rgba(255,233,196,0.55)'; c.font='600 12px system-ui'; c.textAlign='left';
    c.fillText((i<14?'✓ ':'○ ')+r,x,y);
  });
  panel(c,612,594,632,90,'MEDALS — 9 / 24');
  MEDALS.slice(0,12).forEach((m,i)=>{
    const x=624+(i%4)*156, y=628+Math.floor(i/4)*21;
    c.fillStyle=i<9?'#ffd76b':'rgba(255,233,196,0.5)'; c.font='700 12px system-ui'; c.textAlign='left';
    c.fillText((i<9?'★ ':'☆ ')+m,x,y);
  });
  drawFooter(c,W,H);
}
function drawDebrief(t){
  scene(t);
  drawBoat(c,W*0.40,H*0.55,0.92,0.06,t,S.plane.paint,S.plane.trim,{winch:true});
  drawEmbers(c,W,H,t,60);
  drawTopBar(c,W,S);
  panel(c,W-560,150,524,430,'DEBRIEF — SORTIE 3 COMPLETE');
  c.textAlign='left'; c.fillStyle='#ffe9c4'; c.font='900 34px system-ui';
  c.fillText('12 SOULS HOME.',W-536,206);
  c.font='700 16px system-ui'; c.fillStyle='#ffb36b';
  c.fillText('Landed RWY 27 with 4 minutes of fuel and one honest flap.',W-536,234);
  const rows=[['Gates threaded','6 / 6','+3,600'],['Raft crews winched','3 / 3','+4,500'],
    ['Chapel fire doused','yes','+1,200'],['Hull remaining','78%','+780'],
    ['Fuel discipline','bingo +4','+600'],['Ash-front margin','07:42','+1,770']];
  rows.forEach(([a,b,v],i)=>{ const y=272+i*34;
    c.fillStyle='#ffe9c4'; c.font='600 15px system-ui'; c.fillText(a,W-536,y);
    c.textAlign='center'; c.fillText(b,W-300,y);
    c.textAlign='right'; c.fillStyle='#78ffaa'; c.font='800 15px system-ui'; c.fillText(v,W-60,y);
    c.textAlign='left'; });
  c.strokeStyle='rgba(255,183,107,0.5)'; c.beginPath(); c.moveTo(W-536,478); c.lineTo(W-60,478); c.stroke();
  c.fillStyle='#ffd76b'; c.font='900 24px system-ui';
  c.fillText('SCORE '+S.score.toLocaleString()+'  ×'+S.mult.toFixed(1),W-536,514);
  c.font='700 15px system-ui'; c.fillStyle='#ffe9c4';
  c.fillText('★ MEDAL: BINGO BRAIN   ·   NEXT: THE LIGHTHOUSE KEEPER',W-536,544);
  drawMissionCard(c,S);
  drawFooter(c,W,H);
}
function step(dt){
  if(S.paused) return;
  S.t+=dt; ashSec=Math.max(0,ashSec-dt); S.ashClock=fmtClock(ashSec);
  const roll=(held('ArrowRight','KeyD')?1:0)-(held('ArrowLeft','KeyA')?1:0)+(mouse.down?(mouse.x-0.5)*2:0);
  const pitch=(held('ArrowDown','KeyS')?1:0)-(held('ArrowUp','KeyW')?1:0);
  S.bank+= (roll*0.55-S.bank)*Math.min(1,dt*4);
  S.hdg=(S.hdg+S.bank*38*dt+360)%360;
  if(held('ShiftLeft','ShiftRight')) S.throttle=Math.min(1,S.throttle+dt*0.5);
  if(held('ControlLeft','ControlRight')) S.throttle=Math.max(0,S.throttle-dt*0.5);
  const target=52+S.throttle*150*S.plane.speed-pitch*18;
  S.speed+=(target-S.speed)*Math.min(1,dt*0.8);
  S.vsi=-pitch*14+(S.speed-95)*0.05;
  S.alt=Math.max(0,S.alt+S.vsi*60*dt);
  S.rpm=9+S.throttle*15; S.map=14+S.throttle*30; S.oil=70+S.throttle*28;
  S.fuel=Math.max(0,S.fuel-dt*(0.25+S.throttle*0.55));
  S.scroll+=S.speed*dt;
  S.msgT-=dt; engineNote(S.rpm);
  if(S.alt<=2 && S.speed<86){ S.msg='LAGOON TOUCHDOWN — SORTIE COMPLETE'; S.msgT=4; S.mode='debrief'; }
  if(S.fuel<=0){ S.msg='FLAMEOUT — GLIDE FOR THE LAGOON'; S.msgT=3; S.throttle=0; }
}
function onKey(code){
  startAudio();
  if(code==='KeyP') S.paused=!S.paused;
  if(code==='KeyC'){ S.cockpit=!S.cockpit; blip(660); }
  if(code==='KeyM'){ S.msg=toggleMute()?'MUTED':'SOUND ON'; S.msgT=1.5; }
  if(code==='KeyH') S.mode=S.mode==='hangar'?'fly':'hangar';
  if(code==='Space'){ S.water=S.water>50?8:92; S.msg=S.water>50?'SCOOPED 92% — TANK FULL':'WATER AWAY — FIRE DOUSED';
    S.msgT=2.5; S.score+=600; blip(520); }
  if(code==='KeyR'){ S.winch=!S.winch; if(S.winch){ S.souls=Math.min(12,S.souls+4); S.score+=1500;
    S.msg='WINCH AWAY — 4 SOULS ABOARD'; S.msgT=2.5; blip(990);} }
  if(code==='Digit1'){ S.msg='DECISION: LAND NOW, FLAP 15°'; S.msgT=3; S.radioIdx=3; }
  if(code==='Digit2'){ S.msg='DECISION: ONE WINCH PASS, THEN HOME'; S.msgT=3; S.winch=true; }
  if(code==='Enter' && S.mode!=='fly'){ S.mode='fly'; }
  if(['Digit3','Digit4','Digit5','Digit6'].includes(code) && S.mode==='hangar'){
    S.planeIdx=Number(code.slice(-1))-3; S.plane=AIRCRAFT[S.planeIdx]; }
}
bindInput(cv,onKey);
let last=performance.now();
function frame(now){
  const dt=Math.min(0.05,(now-last)/1000); last=now;
  if(S.mode==='fly') step(dt); else S.t+=S.paused?0:dt;
  if(S.mode==='hangar') drawHangar(S.t);
  else if(S.mode==='debrief') drawDebrief(S.t);
  else drawFly(S.t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
