const subBtn = document.getElementById('sub');
const cvBtn = document.getElementById('cv');
const imageContainer = document.querySelector('.image');
const gifImg = document.querySelector('.profile-gif');

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

if (subBtn) {
  subBtn.addEventListener('click', () => {
    window.open(
      'https://www.youtube.com/@adambrkk?sub_confirmation=1',
      '_blank',
      'noopener,noreferrer'
    );
  });
}

if (cvBtn) {
  cvBtn.addEventListener('click', () => {
    window.open('media/CV_Adam_Barkani.pdf', '_blank', 'noopener,noreferrer');
  });
}

if (imageContainer && gifImg) {
  const gifSrc = gifImg.getAttribute('src');

  // Preload the GIF so the first hover plays immediately.
  const preload = new Image();
  preload.src = gifSrc;

  const restartGif = () => {
    if (prefersReducedMotion.matches || !gifSrc) return;
    gifImg.setAttribute('src', gifSrc);
  };

  const play = () => {
    if (prefersReducedMotion.matches) return;
    restartGif();
    imageContainer.classList.add('is-playing');
  };

  const stop = () => {
    imageContainer.classList.remove('is-playing');
  };

  imageContainer.addEventListener('mouseenter', play);
  imageContainer.addEventListener('mouseleave', stop);
  imageContainer.addEventListener('focus', play);
  imageContainer.addEventListener('blur', stop);

  // Support tap-to-toggle on touch devices.
  imageContainer.addEventListener('pointerup', (event) => {
    if (event.pointerType === 'touch') {
      if (imageContainer.classList.contains('is-playing')) {
        stop();
      } else {
        play();
      }
    }
  });
}
