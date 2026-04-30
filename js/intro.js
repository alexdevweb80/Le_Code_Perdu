/* ═══════════════════════════════════════════════
   Le Code Perdu — intro.js
   Terminal cinématique — typewriter ligne par ligne
   ═══════════════════════════════════════════════ */

/* ─── Données des slides ─── */
const SLIDES = [
  {
    act: 'ACTE I — Introduction',
    title: '3070. Le monde après la chute.',
    file: 'acte_01_introduction.log',
    body: `Depuis la derniere guerre nucleaire, la civilisation ne tient plus qu'a un fil. Les villes sont en ruines, les reseaux sont instables, et l'electricite n'a ete retablie que dans quelques zones isolees. Dans ce chaos, les rares survivants tentent de reconstruire ce qu'il reste du monde numérique.

C'est dans ce contexte que toi, simple habitant d'un immeuble délabré, vas découvrir un secret qui dépasse tout ce que tu pouvais imaginer.`,
    quote: null,
  },
  {
    act: 'Chapitre 1',
    title: 'Le disque dur oublié',
    file: 'chapitre_01_disque.log',
    body: `Tout commence le jour ou, en descendant les escaliers, devant l'immeuble tu aperçois un vieux disque dur externe, a moitié enseveli sous des débris. Contre toute attente, il fonctionne encore : le voyant clignote faiblement, comme un coeur prêt a s'arrêter.

Il à surement du tomber du camion des rebelles, qui on piller tous les bâtiments administratif et militaire. Et oui les rebelles on repris le contrôle total de la capitale où règne terreur et horreur...

Je me retrouve seul dans un appartement qui n'es pas le mien qui a miraculeusement survécu au dernier bombardement. Malgré les coupures d'électricité j'arrive a me refaire une petite vie tranquille. Mon boulot maintenant c'est de rétablir notre ancien système de réseau ADSL pour permettre aux habitants d'avoir accès à ce qu'il reste d'internet.

Avec un petit groupe de survivants nous avons commencé à rétablir quelques points stratégiques. J'ai même dû échanger deux boites de raviolis contre un clavier et une souris...

Le courant vient tout juste d'etre rétabli dans ton quartier. Tu décides donc de brancher ce disque dur a ton terminal improvise. Mais un obstacle se dresse immédiatement : le disque est entièrement chiffré. Tu n'as qu'un message d'erreur et un champ de mot de passe. Merde...

Mais un truc m'intrigue : quelques partitions de ce disque ne sont pas chiffrées. Peut-être qu'il y'a des indices sur ce qu'il contient ?`,
    quote: null,
  },
  {
    act: 'Chapitre 2',
    title: 'Premiers indices',
    file: 'chapitre_02_indices.log',
    body: `En fouillant dans les fichiers non verrouilles, tu trouves quelques notes eparpillees. Elles semblent avoir été laissées volontairement, comme si leur proprietaire savait qu'un jour quelqu'un tomberait dessus.

Des centaines de notes et de photos satellites avec des noms de projets et de missions militaires, des coordonnées de bases alliés ou ennemis, des documents sur des incidents diplomatiques… de quoi m'occuper pendant quelques nuits.

Grace a ces fragments d'informations, tu parviens a reconstituer un mot de passe probable. Apres plusieurs tentatives, le disque se déverrouille enfin.

Mais ce que tu découvres dépasse tout ce que tu imaginais. Le premier dossier que tu vois porte le nom de ton père. Et après avoir regardé quelques fichiers, ils portent tous la même signature…`,
    quote: null,
  },
  {
    act: 'Chapitre 3',
    title: "L'heritage de ton pere",
    file: 'chapitre_03_heritage.log',
    body: `Le disque dur appartenait a ton pere. Tu apprends qu'il etait chef du pole de cyber-defense nucléaire du pays, un poste strategique et extremement sensible.

Mon père a toujours travaillé dans de grandes sociétés en informatique. La dernière fois que je l'ai vu c'est quand j'avais 10 ans, quand la toute première guerre des réseaux a commencé. Il a été embarqué par l'armée et les forces spéciales. Depuis, je ne l'ai jamais revu.

Selon les notes, il aurait réussi a fuir a l'étranger juste avant la chute du gouvernement pour échapper aux représailles. Une chance qu'il soit parti.

Mais surtout, tu découvres qu'il travaillait sur un projet secret : la Carte Finale, un système capable de restaurer les infrastructures numériques essentielles du pays. Ce système a été fragmenté, corrompu, et dispersé dans plusieurs modules cryptés.`,
    quote: "Pour comprendre ce qui est arrivé à ton père...\nPour reconstruire ce qu'il a laissé derrière lui...\nPour peut-être sauver ce qu'il reste du monde...\n\nTu dois retrouver et réparer les fragments du Code Perdu.",
  },
];

/* ─── Configuration ─── */
const CHAR_SPEED   = 18;  // ms par caractère
const LINE_PAUSE   = 60;  // ms entre deux lignes

/* ─── État ─── */
let currentSlide  = 0;
let isTyping      = false;
let typewriterRef = null;
let skipRequested = false;

/* ─── Éléments DOM ─── */
const termBody    = document.getElementById('terminal-body');
const termOutput  = document.getElementById('terminal-output');
const termChapter = document.getElementById('terminal-chapter');
const termTitle   = document.getElementById('terminal-title');
const dotsWrapper = document.getElementById('slide-dots');
const btnNext     = document.getElementById('btn-next');
const btnSkip     = document.getElementById('btn-skip');
const hudTime     = document.getElementById('hud-time');
const cursor      = document.getElementById('cursor');

/* ─── Curseur custom ─── */
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

/* ─── Horloge HUD ─── */
function updateClock() {
  if (hudTime) hudTime.textContent = new Date().toTimeString().slice(0, 8);
}
updateClock();
setInterval(updateClock, 1000);

/* ─── Scroll automatique vers le bas ─── */
function autoScroll() {
  if (termBody) termBody.scrollTop = termBody.scrollHeight;
}

/* ─── Création de lignes DOM ─── */
function createLine(text, isGap) {
  const el = document.createElement('div');
  el.className = isGap ? 'term-line gap' : 'term-line';
  if (text) el.textContent = text;
  return el;
}

/* ─── Typewriter : un caractère à la fois sur un élément ─── */
function typeChars(el, text, onDone) {
  let i = 0;
  // Curseur inline
  const cur = document.createElement('span');
  cur.className = 'term-cursor';
  el.appendChild(cur);

  function next() {
    if (skipRequested) {
      el.textContent = text;
      if (onDone) onDone();
      return;
    }
    if (i >= text.length) {
      cur.remove();
      if (onDone) onDone();
      return;
    }
    el.textContent = text.slice(0, i + 1);
    el.appendChild(cur);
    i++;
    autoScroll();
    typewriterRef = setTimeout(next, CHAR_SPEED);
  }
  next();
}

/* ─── Typewriter : ligne par ligne ─── */
function typeLines(lines, lineIdx, onDone) {
  if (lineIdx >= lines.length) {
    if (onDone) onDone();
    return;
  }

  const raw = lines[lineIdx];

  // Ligne vide → gap visuel
  if (raw.trim() === '') {
    termOutput.appendChild(createLine('', true));
    autoScroll();
    typewriterRef = setTimeout(() => typeLines(lines, lineIdx + 1, onDone),
      skipRequested ? 0 : LINE_PAUSE);
    return;
  }

  const el = createLine('');
  termOutput.appendChild(el);

  typeChars(el, raw, () => {
    typewriterRef = setTimeout(() => typeLines(lines, lineIdx + 1, onDone),
      skipRequested ? 0 : LINE_PAUSE);
  });
}

/* ─── Terminer immédiatement le slide courant ─── */
function completeCurrentSlide() {
  skipRequested = true;
  clearTimeout(typewriterRef);

  // Vider et re-remplir instantanément
  termOutput.innerHTML = '';
  const slide = SLIDES[currentSlide];

  // Prompt
  const prompt = document.createElement('div');
  prompt.className = 'term-prompt';
  prompt.innerHTML = `<span class="prompt-sym">root@nexus:~$</span><span class="prompt-cmd"> cat ${slide.file}</span>`;
  termOutput.appendChild(prompt);

  // Toutes les lignes d'un coup
  slide.body.split('\n').forEach(line => {
    const el = createLine(line.trim() === '' ? '' : line, line.trim() === '');
    if (line.trim() !== '') el.textContent = line;
    termOutput.appendChild(el);
  });

  // Citation
  if (slide.quote) showQuote(slide.quote);

  isTyping      = false;
  skipRequested = false;
  autoScroll();
}

/* ─── Afficher la citation ─── */
function showQuote(text) {
  const sep = document.createElement('div');
  sep.className = 'term-sep';
  termOutput.appendChild(sep);

  const q = document.createElement('div');
  q.className = 'term-quote';
  q.style.whiteSpace = 'pre-line';
  q.textContent = text;
  termOutput.appendChild(q);
  autoScroll();

  setTimeout(() => q.classList.add('visible'), 200);
}

/* ─── Mise à jour des points ─── */
function updateDots(index) {
  SLIDES.forEach((_, i) => {
    const dot = document.getElementById('dot-' + i);
    if (!dot) return;
    dot.className = 'dot';
    if (i < index)  dot.classList.add('done');
    if (i === index) dot.classList.add('active');
  });
}

/* ─── Afficher un slide ─── */
function showSlide(index) {
  currentSlide  = index;
  isTyping      = true;
  skipRequested = false;

  const slide = SLIDES[index];

  // Mise à jour HUD terminal
  termChapter.textContent = slide.act;
  termTitle.textContent   = `root@nexus:~/archives/${slide.file}`;

  // Vider le terminal
  termOutput.innerHTML = '';
  termBody.scrollTop = 0;

  // Bouton adapté
  const isLast = index === SLIDES.length - 1;
  btnNext.textContent = isLast ? '▶  JOUER' : '▶  SUIVANT';
  btnNext.className   = isLast ? 'btn-nav play' : 'btn-nav';

  updateDots(index);

  // Ligne de prompt
  const prompt = document.createElement('div');
  prompt.className = 'term-prompt';
  prompt.innerHTML = `<span class="prompt-sym">root@nexus:~$</span><span class="prompt-cmd"> cat ${slide.file}</span>`;
  termOutput.appendChild(prompt);

  // Démarrer le typewriter
  const lines = slide.body.split('\n');
  typeLines(lines, 0, () => {
    isTyping = false;
    if (slide.quote) showQuote(slide.quote);
  });
}

/* ─── Flash glitch entre slides ─── */
function glitchFlash(cb) {
  const flash = document.createElement('div');
  flash.className = 'glitch-flash';
  document.body.appendChild(flash);
  setTimeout(() => { flash.remove(); if (cb) cb(); }, 300);
}

/* ─── Slide suivant ─── */
function nextSlide() {
  if (isTyping) {
    completeCurrentSlide();
    return;
  }
  if (currentSlide < SLIDES.length - 1) {
    glitchFlash(() => showSlide(currentSlide + 1));
  } else {
    launchGame();
  }
}

/* ─── Lancer le jeu ─── */
function launchGame() {
  document.body.style.transition = 'opacity 1.4s ease';
  document.body.style.opacity = '0';
  setTimeout(() => { window.location.href = 'game.html'; }, 1500);
}

/* ─── Construction des points ─── */
function buildDots() {
  SLIDES.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.id = 'dot-' + i;
    dotsWrapper.appendChild(dot);
  });
}

/* ─── Événements ─── */
btnNext.addEventListener('click', nextSlide);
btnSkip.addEventListener('click', launchGame);
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') nextSlide();
  if (e.key === 'Escape') launchGame();
});

/* ─── Init ─── */
buildDots();
showSlide(0);
