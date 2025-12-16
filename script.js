const heartsContainer = document.querySelector('.hearts');
function spawnHeart(){
const h = document.createElement('div');
h.className='heart';
h.style.left = Math.random()*100 + '%';
h.style.bottom = Math.random()*10 + '%';
const size = 12 + Math.random()*28;
h.style.width = size+'px'; h.style.height = size+'px';
h.style.animationDuration = 4 + Math.random()*6 +'s';
h.innerHTML = `<svg viewBox="0 0 32 29.6" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><path d="M23.6 0c-2.9 0-5.4 1.6-6.6 4.1C15.8 1.6 13.3 0 10.4 0 4.7 0 .4 4.7 .4 10.5c0 7.6 9 13.4 15.1 19.1.9.8 2.3.8 3.2 0C22.6 23.9 31.6 18.1 31.6 10.5 31.6 4.7 27.3 0 21.6 0z" fill="var(--accent)"/></svg>`;
heartsContainer.appendChild(h);
setTimeout(()=>{ h.remove(); }, 11000);
}
setInterval(spawnHeart, 700);


// Contador ao vivo desde 02/02/2023 00:00 (ajuste se quiser hora exata)
const start = new Date('2023-02-02T00:00:00');
const yearsEl = document.getElementById('years');
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');


function updateCounter(){
const now = new Date();
let diff = Math.floor((now - start) / 1000); // segundos


const years = Math.floor(diff / (365.25*24*3600));
diff -= Math.floor(years * 365.25*24*3600);
const days = Math.floor(diff / (24*3600));
diff -= days * 24*3600;
const hours = Math.floor(diff / 3600);
diff -= hours * 3600;
const minutes = Math.floor(diff / 60);
const seconds = diff % 60;


yearsEl.textContent = years;
daysEl.textContent = days;
hoursEl.textContent = String(hours).padStart(2,'0');
minutesEl.textContent = String(minutes).padStart(2,'0');
secondsEl.textContent = String(seconds).padStart(2,'0');
}
updateCounter();
setInterval(updateCounter, 1000);


// Ação do botão principal
const askBtn = document.getElementById('askBtn');
askBtn.addEventListener('click', ()=>{
// pequeno efeito
askBtn.classList.add('popped');
// confete simples com emojis
for(let i=0;i<24;i++){
const e = document.createElement('div');
e.textContent = ['❤','💌','🌹','💍'][Math.floor(Math.random()*4)];
e.style.position='fixed';
e.style.left = (40+Math.random()*20)+'%';
e.style.top = (40+Math.random()*20)+'%';
e.style.fontSize = (12+Math.random()*24)+'px';
e.style.opacity=1;
e.style.pointerEvents='none';
document.body.appendChild(e);
const dx = (Math.random()-0.5)*800;
const dy = - (100 + Math.random()*600);
e.animate([
{ transform: 'translate(0,0) scale(1)', opacity:1 },
{ transform: `translate(${dx}px, ${dy}px) scale(1.4)`, opacity:0 }
],{ duration:1400+Math.random()*1600, easing:'cubic-bezier(.2,.8,.2,1)'});
setTimeout(()=>e.remove(),2600);
}


// mensagem personalizada modal faux
const modal = document.createElement('div');
modal.style.position='fixed'; modal.style.inset=0; modal.style.display='flex'; modal.style.alignItems='center'; modal.style.justifyContent='center'; modal.style.background='rgba(0,0,0,0.35)';
modal.innerHTML = `<div style="background:white;padding:22px;border-radius:14px;max-width:420px;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,0.25)"><h2 style="margin:0 0 8px;color:var(--accent)">Eu te amo!</h2><p style="margin:0 0 14px">Quero estar ao seu lado, rir com você e te cuidar todos os dias. Quer namorar comigo?</p><button id=confirmSim style=\"background:var(--accent);color:white;padding:10px 14px;border-radius:10px;border:none;font-weight:700;\">SIM ❤</button></div>`;
document.body.appendChild(modal);
modal.addEventListener('click', (ev)=>{ if(ev.target===modal) modal.remove(); });
document.getElementById('confirmSim').addEventListener('click', ()=>{
modal.remove();
alert('Ela disse SIM! 🎉💖');
});
});


// Maybe button quick reaction
document.getElementById('maybeBtn').addEventListener('click', ()=>{
alert('Oba! ❤️ Obrigado por sempre me fazer sorrir.');
});