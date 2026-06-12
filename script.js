const goInsideButton = document.getElementById('goInside');
const openMailButton = document.getElementById('openMail');
const introScreen = document.querySelector('.intro-screen');
const mainScreen = document.querySelector('.main-screen');
const messageCard = document.getElementById('messageCard');

goInsideButton.addEventListener('click', () => {
  introScreen.classList.remove('active');
  mainScreen.classList.add('active');
});

openMailButton.addEventListener('click', () => {
  messageCard.classList.toggle('open');
  messageCard.setAttribute('aria-hidden', messageCard.classList.contains('open') ? 'false' : 'true');
});
