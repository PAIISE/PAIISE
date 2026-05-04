let heroPlayer;
let modalPlayer;

// 1. INTRO SPLASH LOGIC
document.addEventListener('DOMContentLoaded', () => {
    const intro = document.getElementById('intro-screen');
    const introVideo = document.getElementById('intro-video');
    
    const removeIntro = () => {
        if (intro) intro.classList.add('intro-hidden');
        document.body.classList.remove('loading');
    };

    if (introVideo) {
        introVideo.onended = removeIntro;
        setTimeout(removeIntro, 8000); // Fallback 8s
    } else {
        removeIntro();
    }

    // BOTÃO DA OFERTA -> ABRIR POPUP "PARABÉNS"
    const offerTrigger = document.getElementById('offerTrigger');
    if (offerTrigger) {
        offerTrigger.addEventListener('click', (e) => {
            e.preventDefault(); // abre o popup em vez de sair direto
            openOfferModal();
        });
    }
});

// 2. YOUTUBE API
function onYouTubeIframeAPIReady() {
    heroPlayer = new YT.Player('hero-player', {
        videoId: 'VwdgxGIv9ao',
        playerVars: { 'autoplay': 1, 'controls': 0, 'mute': 1, 'loop': 1, 'playlist': 'VwdgxGIv9ao', 'playsinline': 1 },
        events: { 'onReady': (e) => e.target.playVideo() }
    });
}

// 3. SWIPER
const swiper = new Swiper(".mySwiper", {
    slidesPerView: 2.3,
    spaceBetween: 12,
    freeMode: true,
    breakpoints: {
        768: { slidesPerView: 4.5 },
        1024: { slidesPerView: 6.2 }
    }
});

// 4. MODALS
function openVideoModal(id) {
    const m = document.getElementById('videoModal');
    m.style.display = 'flex';
    if (modalPlayer) modalPlayer.destroy();
    modalPlayer = new YT.Player('modal-player-container', {
        height: '100%', width: '100%', videoId: id,
        playerVars: { 'autoplay': 1 }
    });
}

function openTextModal(type) {
    const m = document.getElementById('textModal');
    document.getElementById('text-title').innerText = "Sobre a PAIISE";
    document.getElementById('text-body').innerHTML = "<p>Aqui, tecnologia não aparece: ela trabalha em silêncio. A interface é limpa, rápida e intuitiva. O acesso é imediato. O controle é seu.</p>";
    m.style.display = 'flex';
}

function closeAllModals(e) {
    if (e.target.classList.contains('modal-overlay') || e.target.classList.contains('close-btn')) {
        document.querySelectorAll('.modal-overlay').forEach(el => el.style.display = 'none');
        if (modalPlayer) modalPlayer.stopVideo();
    }
}

// 5. NAVBAR SCROLL
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (!nav) return;
    window.scrollY > 50 ? nav.classList.add('header-scrolled') : nav.classList.remove('header-scrolled');
});

// Lógica dos Accordions
document.querySelectorAll('.accordion-header').forEach(button => {
    button.addEventListener('click', () => {
        const accordionItem = button.parentElement;
        
        document.querySelectorAll('.accordion-item').forEach(item => {
            if (item !== accordionItem) item.classList.remove('active');
        });

        accordionItem.classList.toggle('active');
    });
});

// Envio para WhatsApp
function sendToWhatsApp() {
    const question = document.getElementById('user-question').value;
    const phoneNumber = "5511916072188"; // COLOQUE SEU NÚMERO AQUI
    
    if (!question) {
        alert("Por favor, digite sua dúvida antes de enviar.");
        return;
    }

    const text = encodeURIComponent(`Olá! Estou no site da PAIISE e tenho uma dúvida: ${question}`);
    const url = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${text}`;
    
    window.open(url, '_blank');
}

// --- LÓGICA DO BOTÃO SUBIR AO TOPO ---
const backToTopBtn = document.getElementById("backToTop");

window.onscroll = function() {
    if (!backToTopBtn) return;
    if (document.body.scrollTop > 500 || document.documentElement.scrollTop > 500) {
        backToTopBtn.style.display = "flex";
    } else {
        backToTopBtn.style.display = "none";
    }
};

if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// Adicionando Scroll Suave aos links internos do Rodapé
document.querySelectorAll('.footer-col ul li a[href^="."]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Inicialização do Carrossel Perfeito (Estilo Netflix)
const netflixSwiper = new Swiper(".netflixSwiper", {
    slidesPerView: 1.5,
    spaceBetween: 15,
    slidesPerGroup: 1,
    loop: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        480: { slidesPerView: 2.2 },
        768: { slidesPerView: 3.5 },
        1024: { slidesPerView: 4.5, spaceBetween: 20 },
        1400: { slidesPerView: 5.5 }
    }
});

// Efeito de Tilt Suave nos Cards
document.querySelectorAll('.netflix-card').forEach(item => {
    item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateX = (y - 0.5) * 10;
        const rotateY = (0.5 - x) * 10;
        item.style.transform = `scale(1.08) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    item.addEventListener('mouseleave', () => {
        item.style.transform = `scale(1) rotateX(0) rotateY(0)`;
    });
});

// --- LÓGICA DO CHAT CONVERSACIONAL ---
const phoneNumber = "5511916072188"; // SUBSTITUA PELO SEU NÚMERO

function toggleChatForm() {
    const chat = document.getElementById('chatFormContainer');
    if (!chat) return;
    chat.style.display = (chat.style.display === 'block') ? 'none' : 'block';
}

async function handlePredefinedQuery(question, btn) {
    const chatBody = document.getElementById('chatBody');
    const options = document.getElementById('chatOptions');
    if (!chatBody || !options) return;

    // 1. Adiciona a mensagem do utilizador no chat
    addMessage(question, 'user');

    // 2. Feedback visual no botão (opcional, para UX)
    btn.style.opacity = "0.7";
    setTimeout(() => btn.style.opacity = "1", 500);

    // 3. Mostra o indicador de digitação
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'typing';
    typingIndicator.innerText = 'Suporte está a escrever...';
    chatBody.appendChild(typingIndicator);
    chatBody.scrollTop = chatBody.scrollHeight;

    // Simula um tempo de resposta de 1.5 segundos
    await new Promise(resolve => setTimeout(resolve, 1500));
    typingIndicator.remove();

    // 4. Define a resposta lógica baseada na pergunta
    let response = "";
    if (question.includes('acesso')) {
        response = "O acesso é imediato via e-mail logo após a confirmação do pagamento! 🚀";
    } else if (question.includes('Smart TV')) {
        response = "Sim! Somos compatíveis com todas as Smart TVs modernas, Android TV, Apple TV e TV Box.";
    } else if (question.includes('garantia')) {
        response = "Tens 7 dias de garantia total. Se não ficares satisfeito, devolvemos 100% do valor sem perguntas!";
    } else {
        response = "Podes tirar todas as tuas dúvidas agora mesmo com a nossa equipa técnica.";
    }

    // 5. Envia a resposta do sistema
    addMessage(response, 'system');

    // 6. NOVIDADE: Envia uma sugestão de WhatsApp CLICÁVEL em vez de redirecionar
    const encodedMsg = encodeURIComponent(`Olá! Selecionei a dúvida: "${question}" e gostaria de falar com um atendente.`);
    const waLink = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMsg}`;
    
    const helpMsg = `Ajudou? Se preferires um atendimento humano, <a href="${waLink}" target="_blank" style="color:#25D366; font-weight:bold; text-decoration:underline;">clica aqui para abrir o nosso WhatsApp</a>.`;
    
    // Pequeno delay para a mensagem de ajuda aparecer depois da resposta
    setTimeout(() => {
        addMessage(helpMsg, 'system');
    }, 800);
}

function addMessage(text, type) {
    const chatBody = document.getElementById('chatBody');
    if (!chatBody) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${type}`;
    msgDiv.innerHTML = `<p>${text}</p>`;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

/* =========================
   POPUP "PARABÉNS" + FOGOS/CONFETES
   ========================= */

let confettiRunning = false;

function openOfferModal() {
    const modal = document.getElementById('offerModal');
    if (!modal) return;
    modal.style.display = 'flex';
    setTimeout(() => launchConfetti(), 250);
}

function closeOfferModal(e) {
    // fecha ao clicar fora do conteúdo
    if (e && e.target && e.target.id === 'offerModal') {
        document.getElementById('offerModal').style.display = 'none';
        confettiRunning = false;
        return;
    }
    // fecha pelo X (chamada direta)
    if (!e) {
        const modal = document.getElementById('offerModal');
        if (modal) modal.style.display = 'none';
        confettiRunning = false;
    }
}

function launchConfetti() {
    if (confettiRunning) return;
    confettiRunning = true;

    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const parent = canvas.parentElement;

    function resize() {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const pieces = Array.from({ length: 140 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        r: Math.random() * 6 + 2,
        vy: Math.random() * 2 + 2,
        vx: (Math.random() - 0.5) * 1.5,
        color: `hsl(${Math.random() * 360}, 100%, 55%)`,
        wobble: Math.random() * 6
    }));

    function draw() {
        if (!confettiRunning) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            return;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            p.y += p.vy;
            p.x += p.vx + Math.sin((p.y / 50) + p.wobble) * 0.5;

            ctx.beginPath();
            ctx.fillStyle = p.color;
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();

            if (p.y > canvas.height + 10) {
                p.y = -10;
                p.x = Math.random() * canvas.width;
            }
        });

        requestAnimationFrame(draw);
    }
    draw();
}
// --- COUNTUP STATS (anima quando entra na tela) ---
(function initCountUpStats(){
  const formatNumberBR = (n) => n.toLocaleString('pt-BR');

  const animateCount = (el) => {
    const target = Number(el.dataset.target || 0);
    const duration = Number(el.dataset.duration || 1600);
    const suffix = el.dataset.suffix || "";

    const startTime = performance.now();
    const startVal = 0;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // easing suave (mais premium)
      const eased = 1 - Math.pow(1 - progress, 3);

      const value = Math.floor(startVal + (target - startVal) * eased);
      el.textContent = `${formatNumberBR(value)}${suffix}`;

      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = `${formatNumberBR(target)}${suffix}`;
    };

    requestAnimationFrame(tick);
  };

  const counters = document.querySelectorAll('.countup');
  if (!counters.length) return;

  const section = document.querySelector('.stats-strip');
  if (!section) return;

  let played = false;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !played) {
        played = true;
        counters.forEach(animateCount);
        obs.disconnect();
      }
    });
  }, { threshold: 0.35 });

  obs.observe(section);
})();
// --- COUNTUP: 0 -> valor quando chegar na seção ---
document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".stats-strip");
  const counters = document.querySelectorAll(".stats-strip .countup");

  if (!section || !counters.length) return;

  // Garante que começa em 0 sempre
  counters.forEach(el => el.textContent = "0");

  const formatBR = (n) => n.toLocaleString("pt-BR");

  const animate = (el) => {
    const target = Number(el.dataset.target || 0);
    const duration = Number(el.dataset.duration || 1600);
    const suffix = el.dataset.suffix || "";

    let startTime = null;

    const step = (time) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);

      // easing suave (premium)
      const eased = 1 - Math.pow(1 - progress, 3);

      const value = Math.floor(target * eased);
      el.textContent = `${formatBR(value)}${suffix}`;

      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = `${formatBR(target)}${suffix}`;
    };

    requestAnimationFrame(step);
  };

  let played = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !played) {
        played = true;
        counters.forEach(animate);
        observer.disconnect(); // toca só 1 vez (sem bug)
      }
    });
  }, { threshold: 0.35 });

  observer.observe(section);
});
// =========================================================
// POPUP AUTOMÁTICO (10s) + TEXTO INTELIGENTE (DIA/HORA) + 1 VEZ
// =========================================================

// Mude para v2, v3... quando quiser que todos vejam de novo
const OFFER_POPUP_VERSION = "v1";
const OFFER_STORAGE_KEY = `paiise_offer_popup_shown_${OFFER_POPUP_VERSION}`;

// Ajuste o valor aqui (em um lugar só)
const OFFER_PRICE_NEW = "R$ 34,80/mês";
const OFFER_PRICE_OLD = "R$ 59,80";
const OFFER_SAVED = "R$ 25,00";

let fireworksRAF = null;
let fireworksCtx = null;
let fireworksCanvas = null;
let fireworksParticles = [];
let lastT = 0;

document.addEventListener("DOMContentLoaded", () => {
  // Atualiza preços no modal (se existirem)
  const oldEl = document.getElementById("offerOldPrice");
  const newEl = document.getElementById("offerNewPrice");
  if (oldEl) oldEl.textContent = OFFER_PRICE_OLD;
  if (newEl) newEl.innerHTML = `${OFFER_PRICE_NEW.split("/")[0]}<span>/${OFFER_PRICE_NEW.split("/")[1] || "mês"}</span>`;

  const alreadyShown = localStorage.getItem(OFFER_STORAGE_KEY) === "1";
  if (!alreadyShown) {
    setTimeout(() => openOfferModal(true), 10000);
  }
});

function openOfferModal(fromTimer = false) {
  const modal = document.getElementById("offerModal");
  if (!modal) return;

  // Marca como mostrado (1 vez por cliente, por versão)
  localStorage.setItem(OFFER_STORAGE_KEY, "1");

  // Texto inteligente com dia/hora local do usuário
  const dyn = document.getElementById("offerDynamicText");
  if (dyn) dyn.innerHTML = buildOfferMessage();

  modal.style.display = "flex";
  modal.classList.add("is-open");

  startFireworks();
}

function closeOfferModal(e) {
  // Se veio pelo clique no overlay, fecha.
  if (e && e.target && e.target.id !== "offerModal") return;

  const modal = document.getElementById("offerModal");
  if (!modal) return;

  modal.classList.remove("is-open");
  modal.style.display = "none";

  stopFireworks();
}

function buildOfferMessage() {
  const now = new Date();

  // Dia da semana + data + hora (pt-BR)
  const weekday = now.toLocaleDateString("pt-BR", { weekday: "long" });
  const date = now.toLocaleDateString("pt-BR");
  const time = now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

  // Primeira letra maiúscula (bonito)
  const weekdayCap = weekday.charAt(0).toUpperCase() + weekday.slice(1);

  return `
    <span style="color:#fff;font-weight:800">${weekdayCap}, ${date}</span> às
    <span style="color:#fff;font-weight:800">${time}</span><br>
    Aproveite agora: <strong style="color:#fff">${OFFER_PRICE_NEW}</strong>
    <span style="color:#9a9a9a">(você economiza ${OFFER_SAVED})</span>
  `;
}

// ------------------------------
// Fogos/confetti minimalistas (canvas)
// ------------------------------
function startFireworks() {
  fireworksCanvas = document.getElementById("promoFireworks");
  if (!fireworksCanvas) return;

  fireworksCtx = fireworksCanvas.getContext("2d");
  resizeCanvas();

  fireworksParticles = [];
  lastT = performance.now();

  // Estouro inicial (parabéns)
  for (let i = 0; i < 6; i++) setTimeout(burst, 140 * i);

  const loop = (t) => {
    const dt = Math.min((t - lastT) / 1000, 0.033);
    lastT = t;

    render(dt);
    fireworksRAF = requestAnimationFrame(loop);
  };

  stopFireworks();
  fireworksRAF = requestAnimationFrame(loop);

  // bursts por ~2.3s
  const endAt = performance.now() + 2300;
  const iv = setInterval(() => {
    if (!fireworksRAF) { clearInterval(iv); return; }
    burst();
    if (performance.now() > endAt) clearInterval(iv);
  }, 280);

  window.addEventListener("resize", resizeCanvas);
}

function stopFireworks() {
  if (fireworksRAF) cancelAnimationFrame(fireworksRAF);
  fireworksRAF = null;

  if (fireworksCtx && fireworksCanvas) {
    const rect = fireworksCanvas.getBoundingClientRect();
    fireworksCtx.clearRect(0, 0, rect.width, rect.height);
  }

  window.removeEventListener("resize", resizeCanvas);
}

function resizeCanvas() {
  if (!fireworksCanvas) return;

  const modal = document.getElementById("offerModal");
  const rect = modal ? modal.getBoundingClientRect() : { width: innerWidth, height: innerHeight };

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  fireworksCanvas.width = Math.floor(rect.width * dpr);
  fireworksCanvas.height = Math.floor(rect.height * dpr);

  fireworksCanvas.style.width = rect.width + "px";
  fireworksCanvas.style.height = rect.height + "px";

  if (fireworksCtx) fireworksCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function burst() {
  if (!fireworksCanvas) return;

  const w = fireworksCanvas.getBoundingClientRect().width;
  const h = fireworksCanvas.getBoundingClientRect().height;

  const x = Math.random() < 0.5 ? w * (0.18 + Math.random() * 0.22) : w * (0.6 + Math.random() * 0.22);
  const y = h * (0.15 + Math.random() * 0.2);

  const count = 26 + Math.floor(Math.random() * 18);

  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2) * (i / count) + (Math.random() * 0.35);
    const speed = 140 + Math.random() * 220;

    fireworksParticles.push({
      x, y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed,
      life: 0,
      ttl: 0.9 + Math.random() * 0.7,
      size: 1.2 + Math.random() * 1.8,
      color: pickColor()
    });
  }
}

function pickColor() {
  const r = Math.random();
  if (r < 0.6) return "rgba(229,9,20,0.95)";      // Netflix red
  if (r < 0.9) return "rgba(255,255,255,0.85)";    // clean white
  return "rgba(251,188,5,0.80)";                   // subtle gold pop
}

function render(dt) {
  if (!fireworksCtx || !fireworksCanvas) return;

  const w = fireworksCanvas.getBoundingClientRect().width;
  const h = fireworksCanvas.getBoundingClientRect().height;

  // rastro minimalista premium
  fireworksCtx.fillStyle = "rgba(0,0,0,0.18)";
  fireworksCtx.fillRect(0, 0, w, h);

  const gravity = 520;
  const drag = 0.985;

  fireworksParticles = fireworksParticles.filter(p => {
    p.life += dt;
    if (p.life > p.ttl) return false;

    p.vx *= drag;
    p.vy = p.vy * drag + gravity * dt;

    p.x += p.vx * dt;
    p.y += p.vy * dt;

    const alpha = 1 - (p.life / p.ttl);
    fireworksCtx.beginPath();
    fireworksCtx.fillStyle = p.color.replace(/0\.\d+\)/, `${Math.max(alpha * 0.95, 0.06)})`);
    fireworksCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    fireworksCtx.fill();

    return true;
  });
}
