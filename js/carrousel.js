const carousel = document.querySelector('.carousel-images');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let index = 0;

nextBtn.addEventListener('click', () => {
  const totalImages = carousel.children.length;
  index++;

  if (index > totalImages - 3) { // muestra 3 por vez, podés ajustar
    index = 0;
  }

  carousel.style.transform = `translateX(${-index * 200}px)`;
});

prevBtn.addEventListener('click', () => {
  const totalImages = carousel.children.length;
  index--;

  if (index < 0) {
    index = totalImages - 3;
  }

  carousel.style.transform = `translateX(${-index * 200}px)`;
});