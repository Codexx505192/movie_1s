

// slider-1-⬇⬇
const slider = document.querySelector('.slider');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

nextBtn.addEventListener('click', () => {
  slider.scrollLeft += 150; // Прокрутка вправо
});

prevBtn.addEventListener('click', () => {
  slider.scrollLeft -= 150; // Прокрутка влево
});
// slider-1-⬆⬆



// -slider-2⬇⬇
const sliderTrack = document.querySelector(".slider-track");
const btnPrev = document.querySelector(".slider-btn-prev");
const btnNext = document.querySelector(".slider-btn-next");

const scrollAmount = 100; // на сколько пикселей листать за раз

btnNext.addEventListener("click", () => {
  sliderTrack.scrollBy({
    left: scrollAmount,
    behavior: "smooth"
  });
});

btnPrev.addEventListener("click", () => {
  sliderTrack.scrollBy({
    left: -scrollAmount,
    behavior: "smooth"
  });
});
// -slider-2⬆⬆


document.querySelectorAll(".accordion-header").forEach(header => {
  header.addEventListener("click", () => {
    const item = header.parentElement;
    item.classList.toggle("active");
  });
});


// ---
new Swiper('.swiper', {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  coverflowEffect: {
    rotate: 0,
    stretch: 0,
    depth: 200,
    modifier: 2,
    slideShadows: false,
  },
});
// --



