// ====== PERSONALIZA AQUÍ ======
const START = new Date('2026-10-01T00:00:00'); // fecha en que empezaron (AAAA-MM-DDTHH:MM:SS)
const FIRMA = 'Tu amor'; // pon tu nombre aquí
const CARTA = `Mi vida, Meily:

Hace 2 meses estar contigo cambió mis días, y desde entonces no he dejado de sonreír.
Eres hermosa por fuera, pero lo que más me enamora es cómo eres: tu ternura, tu risa, tu manera de amarme.
Contigo soy feliz de una manera sencilla y tranquila. Cada cita, cada mensaje y cada llamada me hace sentir paz, todo es gracias a ti.
Y te vuelvo a repetir que nunca dejaré de amarte y estaré a tu lado pase lo que pase, nada será más importante que amarte y hacerte feliz.

Gracias por elegirme, mi amor. Quiero seguir sumando meses a tu lado.

Con todo mi cariño,
${FIRMA} 💗`;
// ==============================

const $ = id => document.getElementById(id);
const cv = $('garden'), ctx = cv.getContext('2d');
const COLORS = ['#ff6f9c','#ffb3c7','#ff8fab','#ffd166','#f48fb1','#ce93d8','#fff'];
let flowers = [], petals = [];

function resize(){ cv.width = innerWidth; cv.height = innerHeight; }
addEventListener('resize', resize); resize();

function plant(x, y){
  flowers.push({ x, y: cv.height, top: y ?? cv.height - 80 - Math.random()*cv.height*.45,
    r: 14 + Math.random()*16, n: 5 + Math.floor(Math.random()*4),
    color: COLORS[Math.floor(Math.random()*COLORS.length)], p: 0 });
}
function drawFlower(f){
  const grow = Math.min(f.p, 1), bloom = Math.max(0, Math.min(f.p - 1, 1));
  const cy = f.y - (f.y - f.top) * grow;
  ctx.strokeStyle = '#6aa84f'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(f.x, f.y);
  ctx.quadraticCurveTo(f.x + 12, (f.y + cy)/2, f.x, cy); ctx.stroke();
  if(!bloom) return;
  const r = f.r * bloom, sway = Math.sin(Date.now()/900 + f.x) * .15;
  ctx.save(); ctx.translate(f.x, cy); ctx.rotate(sway);
  ctx.fillStyle = f.color;
  for(let i = 0; i < f.n; i++){
    ctx.rotate(Math.PI*2/f.n);
    ctx.beginPath(); ctx.ellipse(0, -r*.9, r*.5, r, 0, 0, Math.PI*2); ctx.fill();
  }
  ctx.fillStyle = '#ffd54f'; ctx.beginPath(); ctx.arc(0, 0, r*.4, 0, Math.PI*2); ctx.fill();
  ctx.restore();
}
function loop(){
  ctx.clearRect(0, 0, cv.width, cv.height);
  flowers.forEach(f => { f.p = Math.min(f.p + .012, 2); drawFlower(f); });
  if(Math.random() < .08) petals.push({ x: Math.random()*cv.width, y: -10, s: 4 + Math.random()*5, v: 1 + Math.random()*1.5, d: Math.random()*6 });
  petals = petals.filter(p => p.y < cv.height + 10);
  ctx.fillStyle = '#ffb3c7aa';
  petals.forEach(p => { p.y += p.v; p.x += Math.sin(p.y/40 + p.d); ctx.beginPath(); ctx.ellipse(p.x, p.y, p.s, p.s/2, p.d, 0, Math.PI*2); ctx.fill(); });
  requestAnimationFrame(loop);
}
loop();
addEventListener('click', e => { if(e.target.tagName !== 'BUTTON') for(let i = 0; i < 2; i++) plant(e.clientX + i*30, e.clientY); });

function tick(){
  const s = Math.max(0, Math.floor((Date.now() - START)/1000));
  const v = [['días', Math.floor(s/86400)], ['horas', Math.floor(s/3600)%24], ['min', Math.floor(s/60)%60], ['seg', s%60]];
  $('counter').innerHTML = v.map(([l, n]) => `<div><b>${n}</b>${l}</div>`).join('');
}
setInterval(tick, 1000); tick();

function typeLetter(){
  let i = 0; const el = $('typed');
  (function t(){ el.textContent = CARTA.slice(0, i++); if(i <= CARTA.length) setTimeout(t, 35); })();
}

$('open').onclick = () => {
  $('intro').classList.add('hidden'); $('content').classList.remove('hidden');
  $('music').play().catch(() => {});
  for(let i = 0; i < 14; i++) setTimeout(() => plant(Math.random()*cv.width), i*250);
  const io = new IntersectionObserver(es => es.forEach(e => {
    if(e.isIntersecting){ e.target.classList.add('show'); if(e.target.classList.contains('letter') && !$('typed').textContent) typeLetter(); }
  }), { threshold: .25 });
  document.querySelectorAll('.block').forEach(b => io.observe(b));
};

// ===== Ramo de sakuras =====
function sakura(g, x, y, r, rot){
  if(r < 1) return;
  g.save(); g.translate(x, y); g.rotate(rot);
  for(let i = 0; i < 5; i++){
    g.rotate(Math.PI*2/5);
    const gr = g.createLinearGradient(0, 0, 0, -r);
    gr.addColorStop(0, '#ff8fb1'); gr.addColorStop(1, '#ffe6ee');
    g.fillStyle = gr; g.strokeStyle = '#f48fb1'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(0, 0);
    g.bezierCurveTo(-r*.7, -r*.3, -r*.6, -r*1.1, -r*.12, -r);
    g.lineTo(0, -r*.88); g.lineTo(r*.12, -r);   // muesca típica del pétalo de sakura
    g.bezierCurveTo(r*.6, -r*1.1, r*.7, -r*.3, 0, 0);
    g.fill(); g.stroke();
  }
  g.strokeStyle = g.fillStyle = '#d81b60';
  for(let i = 0; i < 8; i++){
    const a = i*Math.PI/4, px = Math.cos(a)*r*.3, py = Math.sin(a)*r*.3;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(px, py); g.stroke();
    g.beginPath(); g.arc(px, py, r*.04 + .5, 0, 7); g.fill();
  }
  g.restore();
}

function bouquet(){
  const g = $('bouquet').getContext('2d'), W = 360, H = 420, bx = W/2, by = 380;
  const fl = [[180,70,34],[110,110,30],[250,110,30],[70,170,26],[290,170,26],
              [150,150,32],[215,150,32],[180,215,28],[115,215,24],[245,215,24]]
    .map(([x, y, r], i) => ({ x, y, r, rot: Math.random()*6, d: i*10 }));
  let t = 0;
  (function frame(){
    g.clearRect(0, 0, W, H); t++;
    g.strokeStyle = '#6b8f47'; g.lineWidth = 4; g.lineCap = 'round';
    fl.forEach(f => {
      const p = Math.min(Math.max((t - f.d)/30, 0), 1);
      g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + (f.x - bx)*p, by + (f.y - by)*p); g.stroke();
    });
    // papel de envolver
    g.fillStyle = '#ffe0ea'; g.strokeStyle = '#f8bbd0'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(bx, 400); g.lineTo(90, 255); g.lineTo(270, 255); g.closePath(); g.fill(); g.stroke();
    // lazo
    g.fillStyle = '#e91e63';
    g.beginPath(); g.moveTo(128, 312); g.lineTo(232, 312); g.lineTo(224, 326); g.lineTo(136, 326); g.fill();
    g.beginPath(); g.ellipse(160, 319, 18, 9, -.4, 0, 7); g.ellipse(200, 319, 18, 9, .4, 0, 7); g.fill();
    g.beginPath(); g.arc(bx, 319, 6, 0, 7); g.fill();
    // flores
    fl.forEach(f => {
      const s = Math.min(Math.max((t - f.d - 20)/30, 0), 1);
      sakura(g, f.x, f.y, f.r*s, f.rot + Math.sin(t/60 + f.d)*.05);
    });
    requestAnimationFrame(frame);
  })();
}

$('surprise').onclick = () => {
  $('secret').classList.remove('hidden'); $('surprise').classList.add('hidden');
  bouquet();
  $('secret').scrollIntoView({ behavior: 'smooth', block: 'center' });
  for(let i = 0; i < 30; i++) setTimeout(() => plant(Math.random()*cv.width), i*100);
};
