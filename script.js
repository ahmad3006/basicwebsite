const btnGreet = document.getElementById('btn-greet');
const greeting = document.getElementById('greeting');

btnGreet.addEventListener('click', () => {
  const now = new Date();
  const hours = now.getHours();
  let pesan = 'Halo! Semoga hari Anda menyenangkan.';

  if (hours < 12) pesan = 'Selamat pagi! Semoga harimu penuh energi.';
  else if (hours < 18) pesan = 'Selamat siang! Semoga harimu produktif.';
  else pesan = 'Selamat malam! Istirahat yang nyaman.';

  greeting.textContent = pesan;
});
