const contactBtn = document.getElementById("contact-btn");
const contactInfo = document.getElementById("contact-info");

contactBtn.addEventListener("click", function () {
contactInfo.textContent = "Email: aiman.kampusfit@umt.edu.my | Hours: Mon–Fri, 5 PM – 7 PM";
});

const fields = document.querySelectorAll(".track-field");
const formBar = document.getElementById("form-bar");
const formStatus = document.getElementById("form-status");
const form = document.getElementById("signup-form");

function updateProgress() {
let filled = 0;
fields.forEach(function (field) {
if (field.value.trim() !== "") {
filled++;
}
});

const percent = filled * 25;
formBar.style.width = percent + "%";
formBar.textContent = percent + "%";

if (percent === 100) {
formStatus.textContent = "Ready to submit!";
} else {
formStatus.textContent = "";
}
}

fields.forEach(function (field) {
field.addEventListener("input", updateProgress);
field.addEventListener("change", updateProgress);
});

form.addEventListener("submit", function (e) {
e.preventDefault();
alert("Membership form submitted!");
});