"use strict";

const slider = document.querySelector(".carousel");
const slide = document.querySelectorAll(".slide");
const dots = document.querySelector('.dots')
const btnLeft = document.querySelector(".btn-left");
const btnRight = document.querySelector(".btn-right");

let curSlide = 0;
const maxSlide = slide.length;


const createdots = function() {
    slide.forEach((_, index) => {
      dots.insertAdjacentHTML('beforeend', `<button class="dots__dot dots__dot-active" data-dot=${index}></button>`) 
    });
}


createdots()

const slideValue = function (curSlide) {
  slide.forEach((s, i) => {
    s.style.transform = `translate(${100 * (i - curSlide)}%)`;
  });
};

slideValue(0);

const nextSlide = function () {
  if (curSlide === maxSlide - 1) curSlide = 0;
  else ++curSlide;
  slideValue(curSlide);
};

const prevSlide = function () {
  if (curSlide === 0) curSlide = maxSlide - 1;
  else --curSlide;
  slideValue(curSlide);
};

btnLeft.addEventListener("click", prevSlide);
btnRight.addEventListener("click", nextSlide);
document.addEventListener("keydown", function (e) {
  console.log(e.key);
  if (e.key === "ArrowRight") nextSlide();
  if (e.key === "ArrowLeft") prevSlide();
});



