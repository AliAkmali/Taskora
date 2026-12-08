"use strict";
const imgEl = document.querySelectorAll(".Banner > img");
const nextBannerBtn = document.querySelector(".rightBanner");
const prevBannerBtn = document.querySelector(".leftBanner");
let currentIndexBanner = 0;
const nextBanner = () => {
  imgEl[currentIndexBanner].classList.remove("opacity-100", "visible");
  imgEl[currentIndexBanner].classList.add("opacity-0", "invisible");
  currentIndexBanner++;
  if (currentIndexBanner == imgEl.length) {
    currentIndexBanner = 0;
  }
  imgEl[currentIndexBanner].classList.remove("opacity-0", "invisible");
  imgEl[currentIndexBanner].classList.add("opacity-100", "visible");
};
const prevBanner = () => {
  imgEl[currentIndexBanner].classList.remove("opacity-100", "visible");
  imgEl[currentIndexBanner].classList.add("opacity-0", "invisible");
  currentIndexBanner--;
  if (currentIndexBanner < 0) {
    currentIndexBanner = imgEl.length - 1;
  }
  imgEl[currentIndexBanner].classList.remove("opacity-0", "invisible");
  imgEl[currentIndexBanner].classList.add("opacity-100", "visible");
};
nextBannerBtn.addEventListener("click", () => {
  nextBanner();
});
prevBannerBtn.addEventListener("click", () => {
  prevBanner();
});
setInterval(() => {
  nextBanner();
}, 5000);
