const envelope = document.getElementById('envelope');
const envelopeView = document.getElementById('envelope-view');
const letterView = document.getElementById('letter-view');
const closeBtn = document.getElementById('close');
const photo = document.getElementById('photo');
const lines = document.querySelectorAll('.letter p');

lines.forEach(p => p.classList.add('line'));

// If photo.jpg is missing, show a friendly placeholder instead of a broken image.
photo.addEventListener('error', () => {
  const box = document.createElement('div');
  box.className = 'photo-placeholder';
  box.textContent = 'Add your photo: save it as photo.jpg next to index.html';
  photo.replaceWith(box);
});

function openLetter() {
  envelope.classList.add('opening');
  setTimeout(() => {
    envelopeView.hidden = true;
    letterView.hidden = false;
    window.scrollTo(0, 0);
    // Reveal the paragraphs one at a time
    lines.forEach((p, i) => setTimeout(() => p.classList.add('show'), 500 + i * 900));
  }, 700);
}

function closeLetter() {
  letterView.hidden = true;
  lines.forEach(p => p.classList.remove('show'));
  envelope.classList.remove('opening');
  envelopeView.hidden = false;
  envelope.focus();
}

envelope.addEventListener('click', openLetter);
closeBtn.addEventListener('click', closeLetter);
