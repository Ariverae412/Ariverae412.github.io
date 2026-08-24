const slides = document.querySelectorAll(".slide");
const previousButton = document.querySelector(".slider-button-prev");
const nextButton = document.querySelector(".slider-button-next");

let currentSlide = 0;
let sliderTimer;

function showSlide(slideIndex) {
    if (!slides.length) {
        return;
    }

    slides[currentSlide].classList.remove("active");
    currentSlide = (slideIndex + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
}

function changeSlide() {
    showSlide(currentSlide + 1);
}

function restartSlider() {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(changeSlide, 5000);
}

if (slides.length) {
    sliderTimer = setInterval(changeSlide, 5000);
}

previousButton?.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    restartSlider();
});

nextButton?.addEventListener("click", () => {
    changeSlide();
    restartSlider();
});


const hamburger = document.getElementById("hamburger");
const menu = document.querySelector(".menu");

hamburger?.addEventListener("click", () => {
    menu?.classList.toggle("active");
});

document.querySelectorAll(".menu a, .menu button").forEach(menuItem => {
    menuItem.addEventListener("click", () => {
        menu?.classList.remove("active");
    });
});