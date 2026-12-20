// Volcanic archipelago renderer: sky, ash front, sea, islands, runway, rings.
export function seeded(seed){ let s=seed>>>0||1; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
export function drawSky(c,W,H,t,storm){
  const g=c.createLinearGradient(0,0,0,H*0.62);
  g.addColorStop(0,'#2b1a33'); g.addColorStop(0.35,'#7a2f2b'); g.addColorStop(0.68,'#d96a35'); g.addColorStop(1,'#ffb36b');
  c.fillStyle=g; c.fillRect(0,0,W,H*0.62);
  // low sun with ash halo
  const sx=W*0.72, sy=H*0.34;
  const halo=c.createRadialGradient(sx,sy,10,sx,sy,240);
  halo.addColorStop(0,'rgba(255,236,190,0.95)'); halo.addColorStop(0.25,'rgba(255,170,90,0.55)'); halo.addColorStop(1,'rgba(255,120,60,0)');
  c.fillStyle=halo; c.fillRect(sx-240,sy-240,480,480);
  c.fillStyle='#fff3d0'; c.beginPath(); c.arc(sx,sy,34,0,7); c.fill();
  // ash front wall, left
  const rnd=seeded(77);
  for(let i=0;i<46;i++){
    const x=-60+rnd()*W*0.34, y=30+rnd()*H*0.5, r=40+rnd()*110;
    const a=0.10+storm*0.16+rnd()*0.12;
    const rg=c.createRadialGradient(x,y,4,x,y,r);
    rg.addColorStop(0,`rgba(38,30,34,${a+0.25})`); rg.addColorStop(1,'rgba(38,30,34,0)');
    c.fillStyle=rg; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  }
  // lightning flicker in the front
  if(Math.sin(t*2.7)>0.93){ c.strokeStyle='rgba(255,240,200,0.85)'; c.lineWidth=2; c.beginPath();
    let x=W*0.12,y=70; c.moveTo(x,y); for(let i=0;i<6;i++){ x+=(rnd()-0.3)*36; y+=34; c.lineTo(x,y);} c.stroke(); }
  // drifting ember clouds right
  for(let i=0;i<26;i++){
    const x=W*0.4+rnd()*W*0.62, y=24+rnd()*H*0.3, r=26+rnd()*70;
    const rg=c.createRadialGradient(x,y,2,x,y,r);
    rg.addColorStop(0,'rgba(90,44,40,0.35)'); rg.addColorStop(1,'rgba(90,44,40,0)');
    c.fillStyle=rg; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  }
}
export function drawVolcano(c,W,H,t){
  const bx=W*0.60, by=H*0.60, peak=H*0.20;
  // cone with lava gullies
  const g=c.createLinearGradient(0,peak,0,by);
  g.addColorStop(0,'#4a2c2c'); g.addColorStop(0.6,'#5d3a2e'); g.addColorStop(1,'#2e4a3a');
  c.fillStyle=g; c.beginPath();
  c.moveTo(bx-330,by); c.quadraticCurveTo(bx-120,peak+70,bx-38,peak+16);
  c.lineTo(bx+44,peak+10); c.quadraticCurveTo(bx+150,peak+90,bx+360,by); c.closePath(); c.fill();
  // crater glow + plume
  c.fillStyle='#ff7a2f'; c.beginPath(); c.ellipse(bx+2,peak+14,42,10,0,0,7); c.fill();
  c.fillStyle='#ffd9a0'; c.beginPath(); c.ellipse(bx+2,peak+13,22,5,0,0,7); c.fill();
  const rnd=seeded(9);
  for(let i=0;i<30;i++){
    const p=(i/30+ (t*0.02)%1)%1, x=bx+Math.sin(p*5)*30-p*190, y=peak-p*150, r=14+p*64;
    const rg=c.createRadialGradient(x,y,2,x,y,r);
    rg.addColorStop(0,`rgba(52,40,44,${0.5-p*0.34})`); rg.addColorStop(1,'rgba(52,40,44,0)');
    c.fillStyle=rg; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  }
  // lava streams
  c.strokeStyle='rgba(255,110,40,0.9)'; c.lineWidth=3; c.lineCap='round';
  for(const off of [-70,-24,30,84]){
    c.beginPath(); let x=bx+off*0.4,y=peak+22; c.moveTo(x,y);
    for(let i=0;i<7;i++){ x+=off*0.16+(rnd()-0.5)*14; y+=(by-peak)/7.4; c.lineTo(x,y);} c.stroke();
  }
  c.fillStyle='rgba(255,217,160,0.95)'; c.font='700 15px system-ui'; c.textAlign='center';
  c.fillText('KARANG API  ·  1,480 m', bx, by+22);
}
export function drawSea(c,W,H,t,scroll){
  const hy=H*0.60;
  const g=c.createLinearGradient(0,hy,0,H);
  g.addColorStop(0,'#c96a3f'); g.addColorStop(0.18,'#7a4a4a'); g.addColorStop(0.55,'#274b57'); g.addColorStop(1,'#122e3a');
  c.fillStyle=g; c.fillRect(0,hy,W,H-hy);
  // sun glitter path
  const rnd=seeded(31);
  for(let i=0;i<240;i++){
    const y=hy+Math.pow(rnd(),1.6)*(H-hy), spread=30+(y-hy)*0.55;
    const x=W*0.72+(rnd()-0.5)*spread*2+Math.sin(t*2+i)*4;
    c.fillStyle=`rgba(255,${170+((rnd()*60)|0)},90,${0.25+rnd()*0.5})`;
    c.fillRect(x,y,6+rnd()*26,2);
  }
  // wave strokes moving toward viewer
  c.strokeStyle='rgba(190,230,230,0.20)'; c.lineWidth=2;
  for(let i=0;i<26;i++){
    const p=((i/26)+(scroll*0.0016)%1)%1, y=hy+p*p*(H-hy), w=30+p*260;
    const x=((i*197)%W);
    c.beginPath(); c.moveTo(x-w/2,y); c.quadraticCurveTo(x,y-4-p*8,x+w/2,y); c.stroke();
  }
}
export function drawIsland(c,x,y,r,name,hue,label=true){
  // shore foam, beach, jungle, ridge
  c.fillStyle='rgba(240,250,245,0.75)'; c.beginPath(); c.ellipse(x,y,r*1.14,r*0.30,0,0,7); c.fill();
  c.fillStyle='#e8c98f'; c.beginPath(); c.ellipse(x,y-4,r,r*0.26,0,0,7); c.fill();
  c.fillStyle=hue; c.beginPath(); c.ellipse(x,y-r*0.16,r*0.86,r*0.30,0,0,7); c.fill();
  c.fillStyle='rgba(0,0,0,0.22)'; c.beginPath(); c.ellipse(x+r*0.2,y-r*0.10,r*0.55,r*0.18,0,0,7); c.fill();
  // palm / pine speckle
  const rnd=seeded(x|0);
  c.strokeStyle='rgba(16,44,26,0.85)'; c.lineWidth=2;
  for(let i=0;i<26;i++){
    const px=x+(rnd()-0.5)*r*1.5, py=y-r*0.16+(rnd()-0.5)*r*0.34, h=7+rnd()*10;
    c.beginPath(); c.moveTo(px,py); c.lineTo(px+2,py-h);
    c.moveTo(px+2,py-h); c.lineTo(px-5,py-h-4); c.moveTo(px+2,py-h); c.lineTo(px+9,py-h-4); c.stroke();
  }
  // village lights
  for(let i=0;i<12;i++){ c.fillStyle='rgba(255,214,140,0.95)';
    c.fillRect(x+(rnd()-0.5)*r*1.2, y-6-rnd()*r*0.18, 3,3); }
  if(label){ c.fillStyle='rgba(255,233,196,0.96)'; c.font='700 14px system-ui'; c.textAlign='center';
    c.fillText(name,x,y+r*0.34+16); }
}
export function drawRunway(c,W,H,t){
  // lagoon landing strip ahead, perspective trapezoid with threshold + PAPI
  const cx=W*0.545, topY=H*0.615, botY=H*0.985, topW=54, botW=300;
  c.fillStyle='rgba(18,34,40,0.88)'; c.beginPath();
  c.moveTo(cx-topW,topY); c.lineTo(cx+topW,topY); c.lineTo(cx+botW,botY); c.lineTo(cx-botW,botY); c.closePath(); c.fill();
  c.strokeStyle='rgba(255,233,196,0.9)'; c.lineWidth=3; c.beginPath();
  c.moveTo(cx-topW,topY); c.lineTo(cx-botW,botY); c.moveTo(cx+topW,topY); c.lineTo(cx+botW,botY); c.stroke();
  // centreline dashes
  c.fillStyle='#ffe9c4';
  for(let i=0;i<7;i++){ const p=i/7, y=topY+p*(botY-topY), w=3+p*13, h=8+p*34;
    c.fillRect(cx-w/2,y,w,h); }
  // threshold bars + numbers
  for(let i=-3;i<=3;i++){ if(!i) continue; c.fillRect(cx+i*16-4,topY+6,8,20); }
  c.font='800 30px system-ui'; c.textAlign='center'; c.fillStyle='rgba(255,233,196,0.92)';
  c.fillText('27',cx,H*0.80);
  // edge + PAPI lights
  for(let i=0;i<=8;i++){ const p=i/8, y=topY+p*(botY-topY), w=topW+p*(botW-topW);
    const on=Math.sin(t*4-i)>-0.2;
    c.fillStyle=on?'#ffd76b':'#8a6a30';
    c.beginPath(); c.arc(cx-w-8,y,3+p*4,0,7); c.arc(cx+w+8,y,3+p*4,0,7); c.fill(); }
  for(let i=0;i<4;i++){ c.fillStyle=i<2?'#ff5040':'#ffffff';
    c.beginPath(); c.arc(cx-topW-34,topY+16+i*13,5,0,7); c.fill(); }
  c.fillStyle='rgba(255,233,196,0.95)'; c.font='700 14px system-ui';
  c.fillText('TUMBAGA LAGOON STRIP · RWY 27 · 1,240 m',cx+196,topY-12);
}
export function drawRings(c,W,H,t,got){
  const rings=[{x:0.545,y:0.52,r:66},{x:0.50,y:0.44,r:44},{x:0.565,y:0.375,r:30}];
  rings.forEach((rg,i)=>{
    const x=rg.x*W,y=rg.y*H+Math.sin(t*1.6+i)*4;
    const done=i<got;
    c.strokeStyle=done?'rgba(120,255,170,0.95)':'rgba(255,183,107,0.98)';
    c.lineWidth=7; c.beginPath(); c.arc(x,y,rg.r,0,7); c.stroke();
    c.strokeStyle='rgba(255,255,255,0.75)'; c.lineWidth=2;
    c.beginPath(); c.arc(x,y,rg.r-7,0,7); c.stroke();
    // gate flags + number
    c.fillStyle=done?'#78ffaa':'#ffb36b'; c.font='800 17px system-ui'; c.textAlign='center';
    c.fillText(done?'✓':'GATE '+(i+4),x,y-rg.r-10);
    for(const s of [-1,1]){ c.beginPath(); c.moveTo(x+s*rg.r,y); c.lineTo(x+s*(rg.r+20),y-9); c.lineTo(x+s*rg.r,y+9); c.closePath(); c.fill(); }
  });
}
export function drawEmbers(c,W,H,t,n=90){
  const rnd=seeded(55);
  for(let i=0;i<n;i++){
    const x=((rnd()*W + t*(24+rnd()*40))%(W+40))-20;
    const y=(rnd()*H + Math.sin(t*2+i)*14 + t*9)%H;
    c.fillStyle=`rgba(255,${140+((rnd()*90)|0)},60,${0.35+rnd()*0.6})`;
    c.beginPath(); c.arc(x,y,1+rnd()*2.4,0,7); c.fill();
  }
}
export function drawRafts(c,W,H,t){
  const spots=[[0.30,0.86],[0.36,0.90],[0.82,0.88]];
  spots.forEach(([fx,fy],i)=>{
    const x=fx*W,y=fy*H+Math.sin(t*2.2+i*2)*3;
    c.fillStyle='#e8542f'; c.beginPath(); c.ellipse(x,y,30,9,0,0,7); c.fill();
    c.fillStyle='#ffd9a0'; c.beginPath(); c.ellipse(x,y-3,22,6,0,0,7); c.fill();
    c.fillStyle='#223'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(x-14+k*9,y-10,4,0,7); c.fill(); }
    // flare
    const fy2=y-46-((t*22+i*30)%36);
    c.fillStyle='rgba(255,90,60,0.95)'; c.beginPath(); c.arc(x+16,fy2,4,0,7); c.fill();
    c.strokeStyle='rgba(255,140,80,0.5)'; c.beginPath(); c.moveTo(x+16,y-12); c.lineTo(x+16,fy2); c.stroke();
    c.fillStyle='rgba(255,233,196,0.95)'; c.font='700 12px system-ui'; c.textAlign='center';
    c.fillText('RAFT '+(i+1)+' · 4 SOULS',x,y+24);
  });
}
