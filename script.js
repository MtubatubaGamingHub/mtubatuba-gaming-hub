const menuButton = document.getElementById('menuButton');
const nav = document.getElementById('nav');
menuButton.addEventListener('click', () => nav.classList.toggle('open'));
document.getElementById('year').textContent = new Date().getFullYear();
