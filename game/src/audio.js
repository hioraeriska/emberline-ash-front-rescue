// Procedural twin-radial engine + radio blips (WebAudio, no assets).
let ctx=null, osc=null, gain=null, muted=false;
export function startAudio(){
  if(ctx) { ctx.resume(); return; }
  try{
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    osc=ctx.createOscillator(); osc.type='sawtooth'; osc.frequency.value=62;
    const sub=ctx.createOscillator(); sub.type='square'; sub.frequency.value=31;
    const filt=ctx.createBiquadFilter(); filt.type='lowpass'; filt.frequency.value=420;
    gain=ctx.createGain(); gain.gain.value=muted?0:0.05;
    osc.connect(filt); sub.connect(filt); filt.connect(gain); gain.connect(ctx.destination);
    osc.start(); sub.start();
  }catch(e){ /* audio optional */ }
}
export function engineNote(rpm){ if(osc) osc.frequency.value=34+rpm*2.1; }
export function blip(freq=880){ if(!ctx||muted) return;
  const o=ctx.createOscillator(), g=ctx.createGain();
  o.frequency.value=freq; g.gain.setValueAtTime(0.08,ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.18);
  o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime+0.2); }
export function toggleMute(){ muted=!muted; if(gain) gain.gain.value=muted?0:0.05; return muted; }
