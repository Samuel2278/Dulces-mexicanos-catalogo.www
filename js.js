document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".carousel-track");
  const prevBtn = document.querySelector(".carousel-prev");
  const nextBtn = document.querySelector(".carousel-next");
  const images = track.querySelectorAll("img");

  let index = 0; // índice actual

  // Función para mostrar la imagen actual
  function updateCarousel() {
    const width = images[0].clientWidth;
    track.style.transform = `translateX(-${index * width}px)`;
  }

  // Botón "siguiente"
  nextBtn.addEventListener("click", () => {
    index++;
    if (index >= images.length) {
      index = 0; // vuelve al inicio
    }
    updateCarousel();
  });

  // Botón "anterior"
  prevBtn.addEventListener("click", () => {
    index--;
    if (index < 0) {
      index = images.length - 1; // va a la última
    }
    updateCarousel();
  });

  // 🔁 Auto-play (opcional: cambia cada 4 segundos)
  setInterval(() => {
    index++;
    if (index >= images.length) index = 0;
    updateCarousel();
  }, 4000);
});
