const menuBoton = document.getElementById('menuBoton');
const menu = document.getElementById('menu');

menuBoton.addEventListener('click', () => {
  menu.classList.toggle('activo');
});
