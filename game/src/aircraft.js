// The rescue flying boat, drawn big in chase view; cockpit variant for shot 2.
export function drawBoat(c,cx,cy,scale,bank,t,paint,trim,opts={}){
  c.save(); c.translate(cx,cy); c.rotate(bank); c.scale(scale,scale);
  const P=paint||'#e8542f', T=trim||'#ffd9a0';
  // shadow spray / wake mist
  c.fillStyle='rgba(220,240,240,0.16)';
  c.beginPath(); c.ellipse(0,118,240,26,0,0,7); c.fill();
  // tailplane + twin fins
  c.fillStyle=P; c.beginPath();
  c.moveTo(-128,58); c.lineTo(128,58); c.lineTo(104,86); c.lineTo(-104,86); c.closePath(); c.fill();
  for(const s of [-1,1]){
    c.beginPath(); c.moveTo(s*96,86); c.lineTo(s*112,18); c.lineTo(s*132,18); c.lineTo(s*128,86); c.closePath(); c.fill();
    c.fillStyle=T; c.fillRect(s*104,30,20,10); c.fillStyle=P;
    c.fillStyle=s<0?'#ff5040':'#50ff90'; c.beginPath(); c.arc(s*118,16,5,0,7); c.fill(); c.fillStyle=P;
  }
  // main wing (parasol, slight dihedral) with aileron lines + roundels
  const wg=c.createLinearGradient(0,-66,0,-6);
  wg.addColorStop(0,T); wg.addColorStop(0.45,P); wg.addColorStop(1,'#8f2f1a');
  c.fillStyle=wg; c.beginPath();
  c.moveTo(-268,-18); c.quadraticCurveTo(-140,-58,0,-62); c.quadraticCurveTo(140,-58,268,-18);
  c.lineTo(252,8); c.quadraticCurveTo(120,-22,0,-24); c.quadraticCurveTo(-120,-22,-252,8); c.closePath(); c.fill();
  c.strokeStyle='rgba(40,16,10,0.55)'; c.lineWidth=2;
  for(const s of [-1,1]){
    c.beginPath(); c.moveTo(s*150,-44); c.lineTo(s*146,-14); c.stroke();
    c.beginPath(); c.moveTo(s*216,-32); c.lineTo(s*210,-4); c.stroke();
    // roundel
    c.fillStyle='#ffe9c4'; c.beginPath(); c.arc(s*188,-26,17,0,7); c.fill();
    c.fillStyle='#c93a22'; c.beginPath(); c.arc(s*188,-26,11,0,7); c.fill();
    c.fillStyle='#2b1a33'; c.beginPath(); c.arc(s*188,-26,5,0,7); c.fill();
    // wingtip float + struts
    c.strokeStyle='rgba(30,18,14,0.9)'; c.lineWidth=4;
    c.beginPath(); c.moveTo(s*196,-8); c.lineTo(s*206,44); c.stroke();
    c.fillStyle=P; c.beginPath(); c.ellipse(s*208,54,34,11,s*0.06,0,7); c.fill();
    c.fillStyle=T; c.fillRect(s*182,46,52,5);
  }
  // engine nacelles + blurred prop discs + exhaust flames
  for(const s of [-1,1]){
    const ex=s*104, ey=-34;
    const eg=c.createLinearGradient(ex-30,ey,ex+30,ey);
    eg.addColorStop(0,'#5a2d16'); eg.addColorStop(0.5,T); eg.addColorStop(1,'#5a2d16');
    c.fillStyle=eg; c.beginPath(); c.ellipse(ex,ey,34,26,0,0,7); c.fill();
    c.fillStyle='#2b1a12'; c.beginPath(); c.ellipse(ex,ey+4,24,17,0,0,7); c.fill();
    // prop disc
    c.fillStyle='rgba(240,230,210,0.20)'; c.beginPath(); c.arc(ex,ey-2,52,0,7); c.fill();
    c.strokeStyle='rgba(255,240,210,0.5)'; c.lineWidth=3;
    c.beginPath(); c.arc(ex,ey-2,52,0,7); c.stroke();
    c.strokeStyle='rgba(40,24,16,0.85)'; c.lineWidth=7; c.lineCap='round';
    for(let k=0;k<3;k++){ const a=t*38+k*2.094+s;
      c.beginPath(); c.moveTo(ex,ey-2); c.lineTo(ex+Math.cos(a)*50,ey-2+Math.sin(a)*50); c.stroke(); }
    c.fillStyle='#ffd76b'; c.beginPath(); c.arc(ex,ey-2,8,0,7); c.fill();
    // exhaust flame + smoke
    const fl=14+Math.sin(t*31+s*3)*6;
    c.fillStyle='rgba(255,140,50,0.85)'; c.beginPath();
    c.moveTo(ex+s*26,ey+16); c.lineTo(ex+s*(26+fl),ey+24); c.lineTo(ex+s*24,ey+28); c.closePath(); c.fill();
  }
  // hull: stepped boat body, keel, spray rails
  const hg=c.createLinearGradient(0,-30,0,120);
  hg.addColorStop(0,T); hg.addColorStop(0.35,P); hg.addColorStop(1,'#6e2413');
  c.fillStyle=hg; c.beginPath();
  c.moveTo(-46,-26); c.quadraticCurveTo(-58,40,-34,92); c.quadraticCurveTo(-16,124,0,128);
  c.quadraticCurveTo(16,124,34,92); c.quadraticCurveTo(58,40,46,-26);
  c.quadraticCurveTo(0,-44,-46,-26); c.closePath(); c.fill();
  c.strokeStyle='rgba(255,233,196,0.8)'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-40,58); c.quadraticCurveTo(0,74,40,58); c.stroke();
  c.beginPath(); c.moveTo(-30,92); c.quadraticCurveTo(0,104,30,92); c.stroke();
  // cockpit glazing, lit instruments, crew silhouettes
  c.fillStyle='#17303c'; c.beginPath();
  c.moveTo(-36,-24); c.quadraticCurveTo(0,-46,36,-24); c.lineTo(30,2); c.quadraticCurveTo(0,-10,-30,2); c.closePath(); c.fill();
  c.fillStyle='rgba(140,220,255,0.55)'; c.beginPath();
  c.moveTo(-30,-22); c.quadraticCurveTo(-8,-36,6,-34); c.lineTo(-2,-8); c.quadraticCurveTo(-18,-10,-26,-4); c.closePath(); c.fill();
  for(const s of [-1,1]){ c.fillStyle='#10161c'; c.beginPath(); c.arc(s*15,-16,8,0,7); c.fill();
    c.fillStyle='#e8b08a'; c.beginPath(); c.arc(s*15,-18,5.4,0,7); c.fill(); }
  c.fillStyle='#ffd76b'; for(let i=0;i<6;i++) c.fillRect(-24+i*9,-2,5,4);
  // cabin windows row + rescue door + lettering
  for(let i=0;i<5;i++){ const y=16+i*17;
    c.fillStyle='#bfe6f2'; c.beginPath(); c.ellipse(-38+Math.abs(i-2)*2,y,6,8,0,0,7); c.fill();
    c.beginPath(); c.ellipse(38-Math.abs(i-2)*2,y,6,8,0,0,7); c.fill(); }
  c.strokeStyle=T; c.lineWidth=3; c.strokeRect(-17,26,34,44);
  c.fillStyle=T; c.font='800 17px system-ui'; c.textAlign='center';
  c.fillText('EMBERLINE',0,52); c.font='700 12px system-ui'; c.fillText('RESCUE · 07',0,68);
  // struts wing-to-hull
  c.strokeStyle='rgba(30,18,14,0.9)'; c.lineWidth=5;
  for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*20,-30); c.lineTo(s*66,-44); c.stroke();
    c.beginPath(); c.moveTo(s*34,6); c.lineTo(s*86,-30); c.stroke(); }
  // damage smoke from right flap when hurt
  if(opts.smoke){ const rnd=Math.random;
    for(let i=0;i<14;i++){ const p=i/14;
      c.fillStyle=`rgba(40,34,36,${0.5-p*0.4})`;
      c.beginPath(); c.arc(150+p*90,-16+p*46+Math.sin(t*6+i)*6,8+p*26,0,7); c.fill(); } }
  // rescue pod drop / winch cable
  if(opts.winch){ c.strokeStyle='rgba(255,233,196,0.9)'; c.lineWidth=2;
    c.beginPath(); c.moveTo(0,110); c.lineTo(6,196); c.stroke();
    c.fillStyle='#e8542f'; c.beginPath(); c.ellipse(6,206,20,9,0,0,7); c.fill();
    c.fillStyle='#223'; c.beginPath(); c.arc(0,196,5,0,7); c.arc(12,196,5,0,7); c.fill(); }
  c.restore();
}
export function drawCockpit(c,W,H,t,state){
  // glareshield + six-pack + yokes, terrain visible through windscreen handled by caller
  c.fillStyle='#1c1410';
  c.beginPath(); c.moveTo(0,H); c.lineTo(0,H*0.66); c.quadraticCurveTo(W/2,H*0.52,W,H*0.66); c.lineTo(W,H); c.closePath(); c.fill();
  c.fillStyle='#2a1d15'; c.fillRect(0,H*0.90,W,H*0.10);
  // windscreen pillars
  c.fillStyle='#1c1410';
  c.beginPath(); c.moveTo(0,0); c.lineTo(W*0.10,0); c.lineTo(W*0.20,H*0.68); c.lineTo(0,H*0.70); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(W,0); c.lineTo(W*0.90,0); c.lineTo(W*0.80,H*0.68); c.lineTo(W,H*0.70); c.closePath(); c.fill();
  c.fillRect(W*0.485,0,W*0.03,H*0.60);
  // rivets + placards
  c.fillStyle='rgba(255,217,160,0.5)';
  for(let i=0;i<40;i++) c.fillRect(20+i*(W-40)/39,H*0.665,3,3);
  const gauges=[['IAS',state.speed,0,220,'kt'],['ALT',state.alt/100,0,120,'x100ft'],['HDG',state.hdg,0,360,'°'],
    ['RPM L',state.rpm,0,28,'x100'],['RPM R',state.rpm-0.4,0,28,'x100'],['FUEL',state.fuel,0,100,'%']];
  gauges.forEach(([label,v,lo,hi,unit],i)=>{
    const gx=W*0.30+(i%3)*W*0.13, gy=H*0.74+Math.floor(i/3)*H*0.145, r=52;
    c.fillStyle='#0d0d10'; c.beginPath(); c.arc(gx,gy,r,0,7); c.fill();
    c.strokeStyle='#c9a86a'; c.lineWidth=4; c.stroke();
    for(let k=0;k<=10;k++){ const a=Math.PI*0.75+k/10*Math.PI*1.5;
      c.strokeStyle='#ffe9c4'; c.lineWidth=k%5?2:3; c.beginPath();
      c.moveTo(gx+Math.cos(a)*(r-12),gy+Math.sin(a)*(r-12));
      c.lineTo(gx+Math.cos(a)*(r-4),gy+Math.sin(a)*(r-4)); c.stroke(); }
    const f=Math.max(0,Math.min(1,(v-lo)/(hi-lo))), a=Math.PI*0.75+f*Math.PI*1.5;
    c.strokeStyle='#ff6a3a'; c.lineWidth=5; c.lineCap='round'; c.beginPath();
    c.moveTo(gx,gy); c.lineTo(gx+Math.cos(a)*(r-16),gy+Math.sin(a)*(r-16)); c.stroke();
    c.fillStyle='#ffd76b'; c.beginPath(); c.arc(gx,gy,6,0,7); c.fill();
    c.fillStyle='#ffe9c4'; c.font='800 15px system-ui'; c.textAlign='center';
    c.fillText(label,gx,gy+30); c.font='700 13px system-ui';
    c.fillText(Math.round(v)+' '+unit,gx,gy-24);
  });
  // yokes + throttle quadrant + checklist card
  for(const s of [-1,1]){ const yx=W/2+s*W*0.30, yy=H*0.86;
    c.strokeStyle='#0d0d10'; c.lineWidth=14; c.beginPath(); c.moveTo(yx,yy+70); c.lineTo(yx,yy); c.stroke();
    c.lineWidth=11; c.beginPath(); c.moveTo(yx-52,yy-16); c.quadraticCurveTo(yx,yy+14,yx+52,yy-16); c.stroke();
    c.fillStyle='#c93a22'; c.beginPath(); c.arc(yx,yy-2,9,0,7); c.fill(); }
  c.fillStyle='#241811'; c.fillRect(W*0.455,H*0.80,W*0.09,H*0.17);
  for(let i=0;i<3;i++){ const tx=W*0.472+i*W*0.026;
    c.strokeStyle='#c9a86a'; c.lineWidth=4; c.beginPath(); c.moveTo(tx,H*0.95); c.lineTo(tx,H*0.845); c.stroke();
    c.fillStyle=['#e8542f','#ffd76b','#2f7f8f'][i]; c.beginPath(); c.arc(tx,H*0.84,10,0,7); c.fill(); }
  c.fillStyle='#f2e3c2'; c.fillRect(W*0.055,H*0.72,150,118);
  c.fillStyle='#33241a'; c.font='800 13px system-ui'; c.textAlign='left';
  c.fillText('ASH APPROACH',W*0.055+10,H*0.72+22);
  c.font='600 12px system-ui';
  ['1 Filters OPEN','2 Cowl flaps TRAIL','3 Bingo +6 min','4 Flap 15° MAX','5 Lagoon clear?'].forEach((s,i)=>
    c.fillText(s,W*0.055+10,H*0.72+44+i*17));
  // warning lights row
  ['ASH','FLAP','FUEL','GEAR','WINCH'].forEach((s,i)=>{
    const lx=W*0.34+i*86, ly=H*0.645, on=(i===1||i===0);
    c.fillStyle=on?'#ff5040':'#3a2a1e'; c.fillRect(lx,ly,74,24);
    c.fillStyle=on?'#fff':'#a98a68'; c.font='800 13px system-ui'; c.textAlign='center';
    c.fillText(s,lx+37,ly+17); });
}
