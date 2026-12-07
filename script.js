const envelope = document.getElementById('envelope');
const envelopeView = document.getElementById('envelope-view');
const letterView = document.getElementById('letter-view');
const closeBtn = document.getElementById('close');
const photos = document.querySelectorAll('.polaroid');
const letter = document.querySelector('.letter');
const lines = document.querySelectorAll('.letter p');
const audio = document.getElementById('music');
const musicBtn = document.getElementById('music-btn');
const musicLabel = document.getElementById('music-label');
const musicNote = document.getElementById('music-note');

lines.forEach(p => p.classList.add('line'));

// If a photo file is missing, show a friendly placeholder instead of a broken image.
photos.forEach((fig, i) => {
  const img = fig.querySelector('img');
  img.addEventListener('error', () => {
    const box = document.createElement('div');
    box.className = 'photo-placeholder';
    box.textContent = `Add photo${i + 1}.jpg`;
    img.replaceWith(box);
  });
});

const timers = [];
function later(fn, ms) { timers.push(setTimeout(fn, ms)); }

function openLetter() {
  envelope.classList.add('opening');
  later(() => {
    envelopeView.hidden = true;
    letterView.hidden = false;
    window.scrollTo(0, 0);

    // Photos fade in one by one
    photos.forEach((fig, i) => later(() => fig.classList.add('show'), 300 + i * 450));

    // Then the letter fades in, paragraph by paragraph
    const start = 300 + photos.length * 450 + 300;
    later(() => letter.classList.add('show'), start);
    lines.forEach((p, i) => later(() => p.classList.add('show'), start + 400 + i * 900));
  }, 700);
}

function closeLetter() {
  timers.forEach(clearTimeout);
  timers.length = 0;
  stopMusic();
  letterView.hidden = true;
  photos.forEach(f => f.classList.remove('show'));
  letter.classList.remove('show');
  lines.forEach(p => p.classList.remove('show'));
  envelope.classList.remove('opening');
  envelopeView.hidden = false;
  envelope.focus();
}

// Music: tap to play, tap again to pause
function setPlaying(on) {
  musicBtn.classList.toggle('playing', on);
  musicBtn.setAttribute('aria-pressed', String(on));
  musicLabel.textContent = on ? 'Pause the music' : 'Play our song';
}
function stopMusic() { audio.pause(); setPlaying(false); }

musicBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play().then(() => { musicNote.hidden = true; setPlaying(true); })
      .catch(() => { musicNote.hidden = false; setPlaying(false); });
  } else {
    stopMusic();
  }
});
audio.addEventListener('error', () => { musicNote.hidden = false; setPlaying(false); });

envelope.addEventListener('click', openLetter);
closeBtn.addEventListener('click', closeLetter);
