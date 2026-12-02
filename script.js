// ====== PERSONALIZA AQUÍ ======
const START = new Date('2026-10-01T00:00:00'); // fecha en que empezaron (AAAA-MM-DDTHH:MM:SS)
const FIRMA = 'Tu amor'; // pon tu nombre aquí
const YT_ID = 'rtOvBOTyX00&list'; // ID del video de YouTube con la música
const CARTA = `Mi vida, Meily:

Hace 2 meses estar contigo cambió mis días, y desde entonces no he dejado de sonreír. Con tan solo una foto tuya que recibí la primera vez me llenó de alegría, sentía que progresaba contigo, y yo la guardé como si fuera un tesoro sin saber todavía todo lo que significaría. Recuerdo cuando nuestras conversaciones eran cortas, cuando todavía no éramos nada y yo esperaba tus respuestas con una ilusión que no sabía explicar luego de que me dejaras en visto por un largo tiempo. Poco a poco esas palabras fueron alargándose, empezaron a fluir, y sin darme cuenta me volví alguien que revisa el celular esperando recibir tu respuesta. Hoy no me imagino un día sin escribirte, sin escucharte, sin pensar en ti al despertar y al dormir. Te volviste mi persona favorita, mi hogar, mi calma, y la razón por la que mis días ahora tienen color. Antes todo me parecía monótono, igual, repetido; contigo hasta lo más simple se siente nuevo, especial, como si el mundo hubiera decidido ser un poco más amable conmigo desde que llegaste.

Eres hermosa por fuera, y no tengo ni un solo día en el que no te lo piense, pero lo que más me enamora es cómo eres por dentro: tu ternura, tu risa que me desarma, tu inteligencia y cuando te enfocas en realizar tus cosas, la forma en que me miras o cuando te pido que lo hagas y no puedes mirarme fijamente xd, tu paciencia y tu manera de amarme sin pedir nada a cambio. Contigo aprendí que el amor no tiene que ser ruidoso para ser inmenso. A veces el amor es una cita sencilla, un mensaje a media tarde, una llamada que se alarga porque ninguno quiere colgar, una mano que busca la otra sin decir nada. Cada cita, cada mensaje y cada llamada me hace sentir una paz que nunca había sentido, una tranquilidad profunda que me hace pensar que por fin estoy en el lugar correcto, con la persona correcta. Todo eso es gracias a ti, a tu forma de ser, a la confianza que me diste para contarte cosas que no le cuento a nadie, y a la seguridad de saber que, pase lo que pase, contigo puedo ser yo mismo sin miedo.

Gracias por todos los momentos que ya guardo en mi corazón como si fueran joyas. Gracias por nuestro primer beso, que me hizo entender que contigo todo era distinto, que el amor, la paz y la confianza podían llegar tan de pronto y quedarse tan firmes. Gracias por nuestro primer mes, ese día en que te hice un juramento que pienso cumplir cada día de mi vida. Gracias por el día en que le pusimos Ámbar a tu primer peluche regalado, un detalle pequeño que hoy forma parte de nuestra historia para siempre. Y gracias, sobre todo, por la paciencia que me tuviste en aquella cita en la que no supe expresarme bien. En lugar de alejarte, me escuchaste, me entendiste y juntos lo afrontamos, y ese día comprendí que tenía a mi lado a alguien que de verdad quiere luchar por esto, a alguien que es diferente a todo. Todo lo que has hecho por mí, grande o pequeño, lo he visto, lo he sentido y lo valoro más de lo que las palabras pueden decir.

Por eso quiero decirte, otra vez y todas las veces que haga falta, que nunca dejaré de amarte y estaré a tu lado pase lo que pase. En los días buenos, para celebrar contigo hasta lo más pequeño, y en los días difíciles, para sostenerte, escucharte y recordarte lo valiosa que eres. Prometo cuidarte, respetarte, hacerte reír con mis ocurrencias o tonterías que diga de la nada xd y hacerte sentir segura en mi compañía. Prometo seguir esforzándome por ser mejor, por aprender de mis errores y por darte lo mejor de mí, porque nada será más importante que amarte y hacerte feliz. Gracias por elegirme, mi amor, por abrirme tu corazón, por tomar mi mano y por regalarme tu tiempo, tu cariño y tu confianza. Quiero seguir sumando meses a tu lado, que se vuelvan años, que perdamos la cuenta y que solo nos queden ganas de seguir caminando juntos, de la mano, por el resto de nuestras vidas.

Con todo mi amor y mi corazón entero,
${FIRMA} 💗`;
// ==============================

const $ = id => document.getElementById(id);
const cv = $('garden'), ctx = cv.getContext('2d');
const COLORS = ['#ff6f9c','#ffb3c7','#ff8fab','#ffd166','#f48fb1','#ce93d8','#fff'];
let flowers = [], petals = [];

// ===== Música desde YouTube =====
let ytPlayer, ytReady = false, ytWant = false;
window.onYouTubeIframeAPIReady = () => {
  ytPlayer = new YT.Player('yt', {
    videoId: YT_ID, width: 200, height: 113,
    playerVars: { loop: 1, playlist: YT_ID, playsinline: 1 },
    events: { onReady: () => { ytReady = true; if(ytWant) ytPlayer.playVideo(); } }
  });
};
const ytTag = document.createElement('script');
ytTag.src = 'https://www.youtube.com/iframe_api';
document.head.appendChild(ytTag);

// ===== Jardín de fondo =====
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
addEventListener('click', e => { if(e.target.tagName !== 'BUTTON' && e.target.tagName !== 'IFRAME') for(let i = 0; i < 2; i++) plant(e.clientX + i*30, e.clientY); });

// ===== Contador =====
function tick(){
  const s = Math.max(0, Math.floor((Date.now() - START)/1000));
  const v = [['días', Math.floor(s/86400)], ['horas', Math.floor(s/3600)%24], ['min', Math.floor(s/60)%60], ['seg', s%60]];
  $('counter').innerHTML = v.map(([l, n]) => `<div><b>${n}</b>${l}</div>`).join('');
}
setInterval(tick, 1000); tick();

// ===== Carta =====
function typeLetter(){
  let i = 0; const el = $('typed');
  (function t(){ i += 3; el.textContent = CARTA.slice(0, i); if(i < CARTA.length) setTimeout(t, 30); })();
}

// ===== Abrir la sorpresa =====
$('open').onclick = () => {
  $('intro').classList.add('hidden'); $('content').classList.remove('hidden');
  ytWant = true; if(ytReady) ytPlayer.playVideo();          // empieza la música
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
    g.save(); g.rotate(i*Math.PI*2/5);
    const gr = g.createRadialGradient(0, 0, 0, 0, -r*.5, r*1.05);
    gr.addColorStop(0, '#e8417a'); gr.addColorStop(.35, '#f48fb1'); gr.addColorStop(1, '#ffeaf1');
    g.fillStyle = gr; g.strokeStyle = 'rgba(214,80,125,.45)'; g.lineWidth = .8;
    g.beginPath(); g.moveTo(0, 0);
    g.bezierCurveTo(-r*.55, -r*.25, -r*.78, -r*.95, -r*.2, -r*1.02);
    g.quadraticCurveTo(0, -r*.84, r*.2, -r*1.02);          // muesca del pétalo
    g.bezierCurveTo(r*.78, -r*.95, r*.55, -r*.25, 0, 0);
    g.fill(); g.stroke();
    g.beginPath(); g.moveTo(0, -r*.1); g.lineTo(0, -r*.7); g.stroke(); // vena
    g.restore();
  }
  for(let i = 0; i < 14; i++){                              // estambres
    const a = i*Math.PI*2/14 + .3, l = r*(.32 + .06*((i*7) % 3));
    const px = Math.cos(a)*l, py = Math.sin(a)*l;
    g.strokeStyle = '#d6336c'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(px, py); g.stroke();
    g.fillStyle = '#ffca28'; g.beginPath(); g.arc(px, py, r*.035 + .6, 0, 7); g.fill();
  }
  g.fillStyle = '#b71c5c'; g.beginPath(); g.arc(0, 0, r*.07 + .5, 0, 7); g.fill();
  g.restore();
}

function bouquet(){
  const c = $('bouquet'), g = c.getContext('2d'), W = c.width, H = c.height;
  const bx = W/2, by = H - 90;
  const tips = [[0,-330],[-110,-280],[110,-280],[-170,-200],[170,-200],[-50,-230],[55,-235]];
  const offs = [[0,0,1],[-34,30,.78],[32,36,.72],[-6,66,.55]];
  const qp = (a, b, d, t) => (1-t)*(1-t)*a + 2*(1-t)*t*b + t*t*d;
  const br = tips.map(([dx, dy], i) => {
    const x = bx + dx, y = by + dy;
    return { x, y, cx: bx + dx*.3 + (Math.random()-.5)*30, cy: by + dy*.55, d: i*8, len: Math.hypot(dx, dy)*1.2,
      fl: offs.map(([ox, oy, s]) => ({ x: x + ox + (Math.random()-.5)*10, y: y + oy,
        r: 36*s*(.9 + Math.random()*.3), rot: Math.random()*6, ph: Math.random()*6 })) };
  });
  let t = 0, fall = [];
  (function frame(){
    g.clearRect(0, 0, W, H); t++;
    const e = 1 - Math.pow(1 - Math.min(t/55, 1), 3);        // el ramo sube suavemente
    g.save(); g.translate(0, (1 - e)*160); g.globalAlpha = e; g.lineCap = 'round';

    br.forEach(b => {                                         // ramas
      const p = Math.min(Math.max((t - b.d)/40, 0), 1);
      g.strokeStyle = '#6d4c41'; g.lineWidth = 4;
      g.setLineDash([b.len, b.len]); g.lineDashOffset = b.len*(1 - p);
      g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(b.cx, b.cy, b.x, b.y); g.stroke();
    });
    g.setLineDash([]);

    br.forEach(b => {                                         // hojas
      if(t - b.d < 35) return;
      [[.5, 1], [.72, -1]].forEach(([k, side]) => {
        const lx = qp(bx, b.cx, b.x, k), ly = qp(by, b.cy, b.y, k);
        g.fillStyle = '#8bc34a'; g.beginPath();
        g.ellipse(lx + side*10, ly, 16, 6, side*-.7, 0, 7); g.fill();
      });
    });

    const wg = g.createLinearGradient(bx - 120, 0, bx + 120, 0);   // papel de envolver
    wg.addColorStop(0, '#ffd6e3'); wg.addColorStop(.5, '#fff0f5'); wg.addColorStop(1, '#ffd6e3');
    g.fillStyle = wg; g.strokeStyle = '#f4a9c0'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(bx, H - 8); g.lineTo(bx - 125, by - 70);
    g.quadraticCurveTo(bx, by - 40, bx + 125, by - 70); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(bx, H - 8); g.lineTo(bx - 35, by - 58); g.moveTo(bx, H - 8); g.lineTo(bx + 40, by - 56); g.stroke();

    g.fillStyle = '#e91e63';                                  // lazo
    g.beginPath(); g.moveTo(bx - 52, by + 6); g.lineTo(bx + 52, by + 6); g.lineTo(bx + 44, by + 22); g.lineTo(bx - 44, by + 22); g.fill();
    g.beginPath(); g.ellipse(bx - 28, by + 14, 22, 11, -.4, 0, 7); g.ellipse(bx + 28, by + 14, 22, 11, .4, 0, 7); g.fill();
    g.fillStyle = '#c2185b'; g.beginPath(); g.arc(bx, by + 14, 7, 0, 7); g.fill();

    br.forEach(b => b.fl.forEach(f => {                       // flores
      const s = Math.min(Math.max((t - 60 - b.d)/35, 0), 1);
      sakura(g, f.x, f.y, f.r*s, f.rot + Math.sin(t/50 + f.ph)*.06);
    }));
    g.restore();

    if(t > 110 && Math.random() < .12) fall.push({ x: Math.random()*W, y: -10, s: 4 + Math.random()*4, v: .8 + Math.random(), d: Math.random()*6 });
    fall = fall.filter(p => p.y < H + 10);
    g.fillStyle = '#ffc1d6cc';
    fall.forEach(p => { p.y += p.v; p.x += Math.sin(p.y/35 + p.d); g.beginPath(); g.ellipse(p.x, p.y, p.s, p.s/2, p.d, 0, 7); g.fill(); });
    requestAnimationFrame(frame);
  })();
}

$('surprise').onclick = () => {
  $('secret').classList.remove('hidden'); $('surprise').classList.add('hidden');
  bouquet();
  $('secret').scrollIntoView({ behavior: 'smooth', block: 'center' });
  for(let i = 0; i < 30; i++) setTimeout(() => plant(Math.random()*cv.width), i*100);
};
