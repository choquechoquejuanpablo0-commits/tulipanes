// =========================================================
// CAMPO DE TULIPANES AMARILLOS — interacción
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- mensajes del campo (10 tulipanes) ---------- */
  const fieldMessages = [
    "Los tulipanes amarillos significan pensamientos alegres, y tú me los provocas casi todos los días.",
    "Gracias por ser de las personas con las que no hay que fingir nada.",
    "Contigo hasta las conversaciones sin sentido terminan siendo mis favoritas.",
    "Eres de esas amistades que uno guarda con cuidado, como flor prensada en un libro.",
    "No necesito una razón para escribirte esto, solo quería que lo leyeras hoy.",
    "Gracias por celebrar mis días buenos como si fueran tuyos también.",
    "Si pudiera regalarte un campo entero de flores, este sería el primero.",
    "Contigo el silencio también es cómodo, y eso no es poca cosa.",
    "Gracias por quedarte incluso en las temporadas en las que no tenía mucho que dar.",
    "Esta última flor es la más simple de todas: gracias por existir en mi vida."
  ];

  const field       = document.getElementById('field');
  const vaseCountEl = document.getElementById('vaseCount');
  const vaseTotalEl = document.getElementById('vaseTotal');
  const vaseFlowers = document.getElementById('vaseFlowers');
  const finalFlowers= document.getElementById('finalFlowers');

  vaseTotalEl.textContent = fieldMessages.length;
  let picked = 0;

  function tulipMarkup(){
    return `
      <div class="tulip-leaf left"></div>
      <div class="tulip-leaf right"></div>
      <div class="tulip-head">
        <div class="tp l"></div>
        <div class="tp c"></div>
        <div class="tp r"></div>
      </div>
      <div class="tulip-stem"></div>
    `;
  }

  function miniTulipSVG(){
    return `<svg viewBox="0 0 20 26" xmlns="http://www.w3.org/2000/svg">
      <rect x="8.5" y="14" width="3" height="12" rx="1.5" fill="#6B9B37"/>
      <path d="M10 2 C4 2 3 9 10 12 C17 9 16 2 10 2 Z" fill="#FFC93C"/>
      <path d="M10 2 C6 4 6 9 10 11 Z" fill="#F2A100" opacity=".6"/>
    </svg>`;
  }

  function buildField(){
    field.innerHTML = '';
    vaseFlowers.innerHTML = '';
    finalFlowers.innerHTML = '';
    picked = 0;
    vaseCountEl.textContent = picked;

    fieldMessages.forEach((msg, i) => {
      const slot = document.createElement('button');
      slot.className = 'tulip-slot';
      slot.type = 'button';
      slot.setAttribute('aria-label', `Cortar tulipán ${i+1} de ${fieldMessages.length}`);

      const swayDur = (3 + Math.random() * 2).toFixed(2) + 's';
      const swayDelay = (Math.random() * 2).toFixed(2) + 's';

      slot.innerHTML = `
        <div class="tulip" style="--sway-dur:${swayDur}; --sway-delay:${swayDelay};">${tulipMarkup()}</div>
        <span class="slot-hint">toca para cortar</span>
        <span class="slot-message"></span>
      `;
      slot.addEventListener('click', () => pickTulip(slot, msg));
      field.appendChild(slot);
    });
  }

  function pickTulip(slot, msg){
    if (slot.classList.contains('picked')) return;
    slot.classList.add('picked');
    slot.querySelector('.slot-message').textContent = msg;

    picked++;
    vaseCountEl.textContent = picked;

    const mini = document.createElement('div');
    mini.className = 'mini-tulip';
    mini.innerHTML = miniTulipSVG();
    vaseFlowers.appendChild(mini);

    const finalTulip = document.createElement('div');
    finalTulip.className = 'tulip';
    finalTulip.style.setProperty('--sway-dur', (3 + Math.random() * 2).toFixed(2) + 's');
    finalTulip.style.transform = `scale(0.55) rotate(${Math.floor(Math.random()*20-10)}deg)`;
    finalTulip.innerHTML = tulipMarkup();
    finalFlowers.appendChild(finalTulip);
  }

  buildField();

  document.getElementById('regrowBtn').addEventListener('click', () => {
    buildField();
    document.getElementById('fieldSection').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('scrollCue').addEventListener('click', () => {
    document.getElementById('fieldSection').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- florecitas amarillas decorativas flotando ---------- */
  const daisyField = document.getElementById('daisyField');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function spawnDaisy(){
    if (reduceMotion) return;
    const daisy = document.createElement('div');
    daisy.className = 'daisy';
    const size = 10 + Math.random() * 10;
    daisy.style.width = size + 'px';
    daisy.style.height = size + 'px';
    daisy.style.left = (Math.random() * 100) + 'vw';
    daisy.style.top = '105vh';
    const duration = 14 + Math.random() * 10;
    daisy.style.animationDuration = duration + 's';
    daisy.innerHTML = `<div class="petal-ring">
      <div class="dpetal"></div><div class="dpetal"></div><div class="dpetal"></div>
      <div class="dpetal"></div><div class="dpetal"></div>
      <div class="dcenter"></div>
    </div>`;
    daisyField.appendChild(daisy);
    setTimeout(() => daisy.remove(), duration * 1000 + 200);
  }
  setInterval(spawnDaisy, 1300);
  for (let i = 0; i < 6; i++) setTimeout(spawnDaisy, i * 500);

  /* ---------- generador de nota personalizada ---------- */
  const compliments = [
    "porque tener una amiga como tú hace que todo se sienta más liviano.",
    "porque siempre sabes qué decir cuando más lo necesito.",
    "porque tu forma de querer a la gente es de lo más bonito que conozco.",
    "porque contigo hasta los planes simples se vuelven mis favoritos.",
    "porque nunca tuve que fingir nada contigo, y eso vale más de lo que parece.",
    "porque tu risa arregla los días que empiezan mal.",
    "porque eres de las personas que uno quiere cerca en lo importante.",
    "porque nunca me soltaste la mano, ni cuando fue difícil sostenerla.",
    "porque me haces mejor persona solo con estar cerca.",
    "porque contigo la amistad nunca se sintió complicada."
  ];

  const friendNameInput = document.getElementById('friendName');
  const generateBtn = document.getElementById('generateNote');
  const shuffleBtn  = document.getElementById('shuffleNote');
  const noteCard    = document.getElementById('noteCard');
  const noteToName  = document.getElementById('noteToName');
  const noteMessage = document.getElementById('noteMessage');
  const copyBtn     = document.getElementById('copyNote');
  const copyToast   = document.getElementById('copyToast');

  try {
    const saved = localStorage.getItem('tulipanes_amarillos_nombre');
    if (saved) friendNameInput.value = saved;
  } catch(e){}

  function pickCompliment(){
    return compliments[Math.floor(Math.random() * compliments.length)];
  }

  function renderNote(){
    const name = friendNameInput.value.trim() || 'ti';
    noteToName.textContent = name;
    noteMessage.textContent = `Este tulipán amarillo es para ${name}, ${pickCompliment()}`;
    noteCard.hidden = false;
    shuffleBtn.style.display = 'inline-block';
    try { localStorage.setItem('tulipanes_amarillos_nombre', name === 'ti' ? '' : name); } catch(e){}
    noteCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  generateBtn.addEventListener('click', renderNote);
  shuffleBtn.addEventListener('click', () => {
    noteMessage.textContent = `Este tulipán amarillo es para ${noteToName.textContent}, ${pickCompliment()}`;
  });
  friendNameInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') renderNote(); });

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(noteMessage.textContent);
      copyToast.classList.add('show');
      setTimeout(() => copyToast.classList.remove('show'), 1600);
    } catch (e) {
      alert('Selecciona y copia el mensaje manualmente:\n\n' + noteMessage.textContent);
    }
  });

});
