/* ═══════════════════════════════════════════════
   Le Code Perdu — main.js
   Thème : Post-Apocalyptique / Cyberpunk / Hacking
   ═══════════════════════════════════════════════ */

/* ─── Custom cursor ─── */
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

/* ─── HUD clock (mise à jour chaque seconde) ─── */
function updateClock() {
  const now = new Date();
  document.getElementById('hud-time').textContent = now.toTimeString().slice(0, 8);
}
updateClock();
setInterval(updateClock, 1000);

/* ─── Messages du terminal de log ─── */
const LOG_MESSAGES = [
  { t:  400, msg: '> INIT kernel... [OK]',              cls: 'ok'    },
  { t:  900, msg: '> Chargement mémoire fragmentée...',  cls: ''      },
  { t: 1600, msg: '> ERREUR: Secteur 0x4F corrompu',    cls: 'error' },
  { t: 2200, msg: '> Bypass sécurité — tentative #1',   cls: 'warn'  },
  { t: 2900, msg: '> Clé cryptographique: ████████',    cls: ''      },
  { t: 3500, msg: '> Reconstruction partition [DONE]',  cls: 'ok'    },
  { t: 4200, msg: '> WARNING: Intrusion détectée!',     cls: 'error' },
  { t: 4800, msg: '> Contre-mesure activée — stealth',  cls: 'warn'  },
  { t: 5400, msg: '> NEXUS_NET connecté [signal: 87%]', cls: 'ok'    },
  { t: 5900, msg: '> Finalisation... Système prêt.',    cls: 'ok'    },
];

const terminal = document.getElementById('logTerminal');

LOG_MESSAGES.forEach(({ t, msg, cls }) => {
  setTimeout(() => {
    const line = document.createElement('div');
    line.className = 'log-line ' + cls;
    line.textContent = msg;
    terminal.prepend(line);
  }, t);
});

/* ─── Barre de progression (synchronisée avec le %) ─── */
const pctEl  = document.getElementById('pct');
const fillEl = document.getElementById('progressFill');
let progress = 0;

const progressInterval = setInterval(() => {
  // Incrément variable → atteint 100% en ~3-5s
  progress = Math.min(100, progress + 1.5 + Math.random() * 2.5);

  const pct = Math.round(progress);
  pctEl.textContent  = pct + '%';
  fillEl.style.width = pct + '%'; // barre = pourcentage affiché

  if (progress >= 100) {
    clearInterval(progressInterval);
    fillEl.style.width = '100%';
    pctEl.textContent  = '100%';
    showStartButton();
  }
}, 60); // 60ms → animation très fluide

/* ─── Compte à rebours (59s) ─── */
let seconds = 59;
const timerEl = document.getElementById('timer');

const countdown = setInterval(() => {
  seconds--;
  if (seconds < 0) {
    clearInterval(countdown);
    return;
  }
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  timerEl.textContent = m + ':' + s;

  // Passe en rouge sous les 10 secondes
  if (seconds <= 10) {
    timerEl.style.color = 'var(--red)';
  }
}, 1000);

/* ─── Affichage du bouton START ─── */
function showStartButton() {
  const btn   = document.getElementById('btnStart');
  const title = document.getElementById('mainTitle');

  btn.style.display = 'block';

  // Burst de glitch supplémentaire sur le titre
  title.style.animation = 'none';
  setTimeout(() => {
    title.style.animation = '';
    title.style.animationDuration = '1.5s';
  }, 50);
}

/* ─── Lancement du jeu (transition de sortie) ─── */
function launchGame() {
  const screen = document.getElementById('mainScreen');
  const bg     = document.querySelector('.bg');

  screen.classList.add('fade-out');
  bg.style.transition = 'filter 1.2s ease, opacity 1.2s ease';
  bg.style.opacity = '0';

  // Redirige vers la scène d'introduction
  setTimeout(() => {
    window.location.href = 'intro.html';
  }, 1300);
}
