// Wait until the page is fully loaded so every element exists
document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);

  const envelope = $('envelope');
  const envelopeView = $('envelope-view');
  const letterView = $('letter-view');
  const closeBtn = $('close');
  const letter = document.querySelector('.letter');
  const photos = document.querySelectorAll('.polaroid');
  const lines = document.querySelectorAll('.letter > p');
  const audio = $('music');
  const musicBtn = $('music-btn');
  const musicLabel = $('music-label');
  const musicNote = $('music-note');

  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  lines.forEach(p => p.classList.add('line'));

  // Missing photo? Show a friendly placeholder instead of a broken image.
  photos.forEach((fig, i) => {
    const img = fig.querySelector('img');
    if (!img) return;
    img.addEventListener('error', () => {
      const box = document.createElement('div');
      box.className = 'photo-placeholder';
      box.textContent = 'Add photo' + (i + 1) + '.jpg';
      img.replaceWith(box);
    });
  });

  // ---------- Open the envelope ----------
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

  // ---------- Fold the letter ----------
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

  // ---------- Music ----------
  function setPlaying(on) {
    if (!musicBtn) return;
    musicBtn.classList.toggle('playing', on);
    musicBtn.setAttribute('aria-pressed', String(on));
    if (musicLabel) musicLabel.textContent = on ? 'Pause the music' : 'Play our song';
  }
  function stopMusic() {
    if (audio) audio.pause();
    setPlaying(false);
  }
  function showNote(show) { if (musicNote) musicNote.hidden = !show; }

  // Envelope listener is attached first, so nothing else can block it
  envelope.addEventListener('click', openLetter);
  if (closeBtn) closeBtn.addEventListener('click', closeLetter);

  if (musicBtn && audio) {
    musicBtn.addEventListener('click', () => {
      if (audio.paused) {
        const p = audio.play();
        if (p && p.then) {
          p.then(() => { showNote(false); setPlaying(true); })
           .catch(() => { showNote(true); setPlaying(false); });
        } else { setPlaying(true); }
      } else {
        stopMusic();
      }
    });
    audio.addEventListener('error', () => { showNote(true); setPlaying(false); });
  }
});
