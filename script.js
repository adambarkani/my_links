const redirectBtn = document.getElementById('sub');

redirectBtn.addEventListener('click', () => {
  window.open('https://www.youtube.com/@adambrkk?sub_confirmation=1', '_blank');
});

const CV = document.getElementById('cv');

CV.addEventListener('click', () => {
  window.open('media/CV_Adam_Barkani.pdf', '_blank');
});