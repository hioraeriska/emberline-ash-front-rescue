// Keyboard + mouse input state.
export const keys = new Set();
export const mouse = { x:0, y:0, down:false };
export function bindInput(canvas, onKey){
  addEventListener('keydown', e=>{ keys.add(e.code); onKey(e.code); 
    if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)) e.preventDefault(); });
  addEventListener('keyup', e=>keys.delete(e.code));
  canvas.addEventListener('pointermove', e=>{ const r=canvas.getBoundingClientRect();
    mouse.x=(e.clientX-r.left)/r.width; mouse.y=(e.clientY-r.top)/r.height; });
  canvas.addEventListener('pointerdown', ()=>mouse.down=true);
  addEventListener('pointerup', ()=>mouse.down=false);
}
export const held = (...codes)=>codes.some(k=>keys.has(k));
