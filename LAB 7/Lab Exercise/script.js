let slideIndex = 0;

function runSlideshow() {
const slides = document.getElementsByClassName("slide");
for (let i = 0; i < slides.length; i++) {
slides[i].style.display = "none";
}
slideIndex++;
if (slideIndex > slides.length) {
slideIndex = 1;
}
slides[slideIndex - 1].style.display = "block";
setTimeout(runSlideshow, 3000);
}

runSlideshow();

const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
btn.addEventListener("click", function () {
const panel = this.nextElementSibling;
if (panel.style.display === "block") {
panel.style.display = "none";
} else {
panel.style.display = "block";
}
});
});

const form = document.getElementById("newsletter-form");
const formMsg = document.getElementById("form-msg");

form.addEventListener("submit", function (event) {
event.preventDefault();
formMsg.textContent = "Thanks for subscribing!";
form.reset();
});