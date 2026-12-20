// Dense flight HUD: mission card, tapes, gauges, damage diagram, chart, radio.
import { ISLANDS } from './missions.js';
export function panel(c,x,y,w,h,title){
  c.fillStyle='rgba(16,12,14,0.78)'; c.strokeStyle='rgba(255,183,107,0.75)'; c.lineWidth=1.5;
  c.beginPath(); c.roundRect(x,y,w,h,8); c.fill(); c.stroke();
  if(title){ c.fillStyle='#ffb36b'; c.font='800 13px system-ui'; c.textAlign='left';
    c.fillText(title,x+10,y+18);
    c.strokeStyle='rgba(255,183,107,0.35)'; c.beginPath(); c.moveTo(x+8,y+24); c.lineTo(x+w-8,y+24); c.stroke(); }
}
export function bar(c,x,y,w,v,color,label,val){
  c.fillStyle='rgba(255,255,255,0.14)'; c.fillRect(x,y,w,9);
  c.fillStyle=color; c.fillRect(x,y,w*Math.max(0,Math.min(1,v)),9);
  c.fillStyle='#ffe9c4'; c.font='700 11px system-ui'; c.textAlign='left';
  c.fillText(label,x,y-3); c.textAlign='right'; c.fillText(val,x+w,y-3); c.textAlign='left';
}
export function drawTopBar(c,W,s){
  panel(c,W/2-330,10,660,54);
  c.textAlign='center'; c.fillStyle='#ffe9c4'; c.font='800 15px system-ui';
  c.fillText('EMBERLINE · SORTIE '+s.sortie.n+'/10 — '+s.sortie.name.toUpperCase(),W/2,32);
  c.font='700 13px system-ui'; c.fillStyle='#ffb36b';
  c.fillText('ASH FRONT '+s.ashClock+'   ·   SCORE '+s.score.toLocaleString()+'  ×'+s.mult.toFixed(1)+
    '   ·   SOULS '+s.souls+'/12   ·   WIND '+s.wind+' kt',W/2,54);
  // heading tape
  panel(c,W/2-210,70,420,40);
  c.save(); c.beginPath(); c.rect(W/2-202,74,404,32); c.clip();
  c.font='800 15px system-ui'; c.textAlign='center';
  for(let d=-60;d<=60;d+=10){
    const hdg=((Math.round(s.hdg/10)*10+d)%360+360)%360;
    const x=W/2+(hdg-((s.hdg%360)+360)%360)*3.2;
    const xx=W/2+d*3.2-((s.hdg%10)*3.2);
    c.fillStyle=hdg%90===0?'#ffd76b':'#ffe9c4';
    c.fillText(hdg===0?'N':hdg===90?'E':hdg===180?'S':hdg===270?'W':String(hdg).padStart(3,'0'),xx,96);
    c.fillRect(xx-1,100,2,6);
  }
  c.restore();
  c.fillStyle='#ff6a3a'; c.beginPath();
  c.moveTo(W/2-8,70); c.lineTo(W/2+8,70); c.lineTo(W/2,82); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.font='800 14px system-ui'; c.textAlign='center';
  c.fillText(String(Math.round(s.hdg)).padStart(3,'0')+'°',W/2,126);
}
export function drawMissionCard(c,s){
  panel(c,14,14,272,286,'MISSION — SORTIE '+s.sortie.n+' / 10');
  c.fillStyle='#ffe9c4'; c.font='700 13px system-ui'; c.textAlign='left';
  wrap(c,s.sortie.goal,24,48,252,17);
  const items=[
    ['Thread smoke gates 4–6',s.gates>=3],['Scoop lagoon water',true],
    ['Douse chapel roof',true],['Winch raft crews x3',s.souls>=8],
    ['Land RWY 27 before front',false],['Hull above 60%',s.hull>60],
  ];
  items.forEach(([txt,done],i)=>{
    const y=118+i*24;
    c.strokeStyle=done?'#78ffaa':'#ffb36b'; c.lineWidth=2; c.strokeRect(24,y-12,14,14);
    if(done){ c.strokeStyle='#78ffaa'; c.beginPath(); c.moveTo(26,y-5); c.lineTo(30,y-1); c.lineTo(37,y-11); c.stroke(); }
    c.fillStyle=done?'#b9f2cd':'#ffe9c4'; c.font='600 13px system-ui'; c.fillText(txt,46,y);
  });
  bar(c,24,282,252,s.gates/6,'#ffb36b','GATES',s.gates+' / 6');
}
export function wrap(c,text,x,y,maxW,lh){
  const words=text.split(' '); let line='',yy=y;
  for(const w of words){ const test=line?line+' '+w:w;
    if(c.measureText(test).width>maxW){ c.fillText(line,x,yy); line=w; yy+=lh; } else line=test; }
  if(line) c.fillText(line,x,yy); return yy;
}
export function drawRightStack(c,W,s){
  const x=W-286;
  panel(c,x,14,272,196,'AIRCRAFT — '+s.plane.name.split(' ')[0]+' '+s.plane.name.split(' ')[1]);
  c.fillStyle='#ffe9c4'; c.font='600 12px system-ui'; c.textAlign='left';
  c.fillText(s.plane.role,x+10,48);
  bar(c,x+10,74,252,s.fuel/100,s.fuel<25?'#ff5040':'#ffd76b','FUEL · BINGO '+s.bingo+' MIN',Math.round(s.fuel)+'%');
  bar(c,x+10,102,252,s.hull/100,s.hull<60?'#ff5040':'#78ffaa','HULL',Math.round(s.hull)+'%');
  bar(c,x+10,130,252,s.water/100,'#6ec6e8','WATER TANK',Math.round(s.water)+'%');
  // per-surface damage
  c.font='700 11px system-ui'; c.fillStyle='#ffb36b'; c.fillText('DAMAGE BY SURFACE',x+10,158);
  const surf=[['L WING',92],['R FLAP',s.flap],['TAIL',88],['HULL',s.hull],['L ENG',97],['R ENG',84]];
  surf.forEach(([n,v],i)=>{
    const sx=x+10+(i%3)*86, sy=166+Math.floor(i/3)*22;
    c.fillStyle=v<60?'#ff8a70':'#b9f2cd'; c.font='700 11px system-ui';
    c.fillText(n+' '+Math.round(v)+'%',sx,sy+10);
  });
  // airframe diagram
  panel(c,x,218,272,128,'AIRFRAME');
  c.save(); c.translate(x+136,282);
  c.strokeStyle='#ffe9c4'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-96,-6); c.lineTo(96,-6); c.stroke();          // wing
  c.beginPath(); c.moveTo(0,-34); c.lineTo(0,44); c.stroke();            // fuselage
  c.beginPath(); c.moveTo(-40,40); c.lineTo(40,40); c.stroke();          // tail
  c.fillStyle='#ffb36b'; c.beginPath(); c.ellipse(0,2,13,34,0,0,7); c.fill();
  const dmg=[[52,-6,'#ff5040','FLAP'],[-52,-6,'#78ffaa',''],[0,40,'#ffd76b',''],[-30,-6,'#78ffaa',''],[30,-6,'#ffd76b','']];
  dmg.forEach(([dx,dy,col,lab])=>{ c.fillStyle=col; c.beginPath(); c.arc(dx,dy,7,0,7); c.fill();
    if(lab){ c.font='800 11px system-ui'; c.textAlign='left'; c.fillText(lab,dx+10,dy+4);} });
  c.restore();
  // chart / minimap
  panel(c,x,354,272,168,'CHART — ASH FRONT →');
  const mx=x+10,my=384,mw=252,mh=126;
  const g=c.createLinearGradient(mx,my,mx+mw,my);
  g.addColorStop(0,'rgba(60,44,48,0.95)'); g.addColorStop(0.38,'rgba(122,58,44,0.85)'); g.addColorStop(1,'rgba(24,58,72,0.95)');
  c.fillStyle=g; c.fillRect(mx,my,mw,mh);
  ISLANDS.forEach(isl=>{
    c.fillStyle=isl.hue; c.beginPath();
    c.ellipse(mx+isl.x*mw,my+isl.y*mh*0.8,isl.r*0.16,isl.r*0.09,0,0,7); c.fill();
    c.fillStyle='#ffe9c4'; c.font='700 9px system-ui'; c.textAlign='center';
    c.fillText(isl.name,mx+isl.x*mw,my+isl.y*mh*0.8+16);
  });
  // route + plane marker
  c.strokeStyle='#ffd76b'; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath();
  c.moveTo(mx+0.2*mw,my+0.78*mh); c.quadraticCurveTo(mx+0.45*mw,my+0.3*mh,mx+0.55*mw,my+0.52*mh);
  c.lineTo(mx+0.8*mw,my+0.6*mh); c.stroke(); c.setLineDash([]);
  c.save(); c.translate(mx+0.55*mw,my+0.52*mh); c.rotate(0.5);
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(0,-9); c.lineTo(6,7); c.lineTo(0,3); c.lineTo(-6,7); c.closePath(); c.fill();
  c.restore();
  c.fillStyle='#ff8a70'; c.font='800 11px system-ui'; c.textAlign='left';
  c.fillText('◀ ASH WALL 4.2 NM',mx+4,my+14);
}
export function drawTapes(c,W,H,s){
  // speed tape left, altitude tape right of centre
  tape(c,W/2-268,H*0.30,64,250,s.speed,10,'KT','#6ec6e8');
  tape(c,W/2+204,H*0.30,76,250,s.alt,200,'FT','#ffd76b');
  // flight path marker + pitch ladder
  c.strokeStyle='rgba(120,255,170,0.95)'; c.lineWidth=3;
  const fx=W/2+40,fy=H*0.44;
  c.beginPath(); c.arc(fx,fy,13,0,7); c.stroke();
  c.beginPath(); c.moveTo(fx-30,fy); c.lineTo(fx-13,fy); c.moveTo(fx+13,fy); c.lineTo(fx+30,fy);
  c.moveTo(fx,fy-13); c.lineTo(fx,fy-24); c.stroke();
  c.lineWidth=2; c.strokeStyle='rgba(255,233,196,0.55)';
  for(const d of [-20,-10,10,20]){ const y=fy+d*2.2, w=d%20?46:74;
    c.beginPath(); c.moveTo(fx-w,y); c.lineTo(fx-24,y); c.moveTo(fx+24,y); c.lineTo(fx+w,y); c.stroke();
    c.fillStyle='rgba(255,233,196,0.8)'; c.font='700 11px system-ui'; c.textAlign='center';
    c.fillText(String(Math.abs(d)),fx-w-14,y+4); }
}
function tape(c,x,y,w,h,val,step,unit,color){
  panel(c,x,y,w,h);
  c.save(); c.beginPath(); c.rect(x+2,y+2,w-4,h-4); c.clip();
  c.font='700 13px system-ui'; c.textAlign='center';
  const base=Math.round(val/step)*step;
  for(let d=-6;d<=6;d++){ const v=base+d*step, yy=y+h/2-(v-val)/step*30;
    c.fillStyle='#ffe9c4'; c.fillText(String(v),x+w/2,yy+4);
    c.fillRect(x+4,yy,10,2); c.fillRect(x+w-14,yy,10,2); }
  c.restore();
  c.fillStyle=color; c.beginPath();
  c.moveTo(x-2,y+h/2-16); c.lineTo(x+w+2,y+h/2-16); c.lineTo(x+w+10,y+h/2);
  c.lineTo(x+w+2,y+h/2+16); c.lineTo(x-2,y+h/2+16); c.closePath(); c.fill();
  c.fillStyle='#14100e'; c.font='800 17px system-ui'; c.textAlign='center';
  c.fillText(Math.round(val),x+w/2,y+h/2+6);
  c.fillStyle='#ffb36b'; c.font='800 12px system-ui'; c.fillText(unit,x+w/2,y+h-8);
}
export function drawGauges(c,W,H,s){
  const gauges=[['IAS',s.speed,0,220],['ALT',s.alt/100,0,120],['VSI',s.vsi+20,0,40],
    ['RPM',s.rpm,0,28],['MAP',s.map,0,50],['OIL',s.oil,0,120]];
  const bw=gauges.length*104+16, x0=W/2-bw/2, y0=H-126;
  panel(c,x0,y0,bw,92);
  gauges.forEach(([label,v,lo,hi],i)=>{
    const gx=x0+58+i*104, gy=y0+42, r=34;
    c.fillStyle='#0d0d10'; c.beginPath(); c.arc(gx,gy,r,0,7); c.fill();
    c.strokeStyle='#c9a86a'; c.lineWidth=3; c.stroke();
    for(let k=0;k<=10;k++){ const a=Math.PI*0.75+k/10*Math.PI*1.5;
      c.strokeStyle='#ffe9c4'; c.lineWidth=2; c.beginPath();
      c.moveTo(gx+Math.cos(a)*(r-8),gy+Math.sin(a)*(r-8));
      c.lineTo(gx+Math.cos(a)*(r-3),gy+Math.sin(a)*(r-3)); c.stroke(); }
    const f=Math.max(0,Math.min(1,(v-lo)/(hi-lo))), a=Math.PI*0.75+f*Math.PI*1.5;
    c.strokeStyle='#ff6a3a'; c.lineWidth=4; c.lineCap='round'; c.beginPath();
    c.moveTo(gx,gy); c.lineTo(gx+Math.cos(a)*(r-11),gy+Math.sin(a)*(r-11)); c.stroke();
    c.fillStyle='#ffd76b'; c.beginPath(); c.arc(gx,gy,4,0,7); c.fill();
    c.fillStyle='#ffe9c4'; c.font='800 12px system-ui'; c.textAlign='center';
    c.fillText(label,gx,gy+r+14);
  });
}
export function drawRadioDecision(c,W,H,s,radioLine){
  panel(c,14,H-212,430,134,'RADIO — 121.5');
  c.font='600 13px system-ui'; c.textAlign='left';
  radioLine.forEach(([who,txt],i)=>{
    c.fillStyle=i===radioLine.length-1?'#ffd76b':'rgba(255,233,196,0.75)';
    wrap(c,who+': '+txt,24,H-178+i*38,410,16);
  });
  // decision card
  panel(c,W-446,H-212,432,134,'DECISION — FLAP DAMAGE + BINGO FUEL');
  c.fillStyle='#ffe9c4'; c.font='700 14px system-ui'; c.textAlign='left';
  c.fillText('[1] Land now, flap 15°, rafts wait  (+hull, −souls)',W-436,H-170);
  c.fillText('[2] One winch pass, land on fumes  (+souls, −fuel)',W-436,H-140);
  c.fillStyle='#ffb36b'; c.font='600 12px system-ui';
  c.fillText('Ash wall 4.2 NM · shear on final · lagoon clear · crew votes 2–1',W-436,H-112);
}
export function drawFooter(c,W,H){
  c.fillStyle='rgba(10,8,10,0.82)'; c.fillRect(0,H-30,W,30);
  c.fillStyle='#ffe9c4'; c.font='600 13px system-ui'; c.textAlign='center';
  c.fillText('A/D roll   W/S pitch   SHIFT/CTRL throttle   SPACE scoop / drop   R winch   1/2 decide   C cockpit   P pause   M mute',W/2,H-10);
}
