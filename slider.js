 let counter = 1;
  const totalSlides = 3;

  function showSlide(n) {
    document.getElementById('radio' + n).checked = true;
    counter = n;
  }

  function nextSlide() {
    counter++;
    if (counter > totalSlides) counter = 1;
    showSlide(counter);
  }

  let slideInterval = setInterval(nextSlide, 4000);

  const radios = document.querySelectorAll('input[name="radio-btn"]');
  radios.forEach(radio => {
    radio.addEventListener('change', () => {
      clearInterval(slideInterval);
      slideInterval = setInterval(nextSlide, 4000);
    });
  });