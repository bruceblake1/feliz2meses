// ====== PERSONALIZA AQUÍ ======
const START = new Date('2026-10-01T00:00:00'); // fecha en que empezaron (AAAA-MM-DDTHH:MM:SS)
const FIRMA = 'Tu amor'; // pon tu nombre aquí
const CARTA = `Mi vida, Meily:

Hace 2 meses el ser tu novia cambió mis días, y desde entonces no he dejado de sonreír.
Eres hermosa por fuera, pero lo que más me enamora es cómo eres: tu ternura, tu risa, tu manera de amarme.
Contigo soy feliz de una manera sencilla y tranquila. Cada cita, cada mensaje y cada llamada me hace sentir paz , todo es gracias a ti.
Y te vuelvo a repetir que nunca dejare de amarte y estare a tu lado pase lo que pase, nada sera mas importante que amarte y hacerte feliz.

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
$('surprise').onclick = () => {
  $('secret').classList.remove('hidden'); $('surprise').classList.add('hidden');
  for(let i = 0; i < 40; i++) setTimeout(() => plant(Math.random()*cv.width), i*80);
};
