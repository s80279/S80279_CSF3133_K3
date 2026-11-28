// Error 1 (grade.html, Line 10): onsubmit="checkMark()" did not return false, causing form submit to reload page and clear result.
// Error 2 (grade.html, Line 17): onclick="showtable()" had lowercase 't', whereas function is named showTable().
// Error 3 (grade.html, Line 19): <script src="grades.js"> pointed to wrong filename instead of grade.js.
// Error 4 (grade.js, Line 2 & 3): Missing '=' assignment operator when reading name and mark values.
// Error 5 (grade.js, Line 4): Used assignment '=' instead of comparison '===' in if (name = "").
// Error 6 (grade.js, Line 5): Missing closing '}' brace for the empty name if block.
// Error 7 (grade.js, Line 8): isNan is misspelled; should be isNaN().
// Error 8 (grade.js, Line 14): Used '&&' instead of '||' in mark < 0 && mark > 100 (a number cannot be both < 0 and > 100).
// Error 9 (grade.js, Line 23-26): Missing ')' in else if (mark >= 50, missing ';' after grade = "c", and missing '=' in grade "F".
// Error 10 (grade.js, Line 28 & 30): getElementByID has wrong casing, "got grade" was missing quotes, and style.colour is misspelled instead of style.color.
// Error 11 (grade.js, Line 38): Loop started at i = 1 instead of i = 0, skipping grade "A".
// Error 12 (grade.js, Line 43): innerHtml has wrong casing instead of innerHTML, and was placed outside showTable().

function checkMark() {
let name = document.forms["gradeForm"]["name"].value.trim();
let markInput = document.forms["gradeForm"]["mark"].value.trim();

if (name === "") {

alert("Name must be filled out.");
return false;

}

// Check for empty mark field
if (markInput === "") {

alert("Mark field cannot be empty.");
return false;

}

if (isNaN(markInput)) {

alert("Please enter a valid numeric value.");
return false;

}

let mark = parseInt(markInput, 10);

if (mark < 0 || mark > 100) {

alert("Mark must be between 0 and 100.");
return false;

}

let grade;
if (mark >= 80) {
grade = "A";
} else if (mark >= 65) {
grade = "B";
} else if (mark >= 50) {
grade = "C";
} else {
grade = "F";
}

let resultEl = document.getElementById("result");
resultEl.innerHTML = name + " got grade " + grade;

// Set result colour based on grade
if (grade === "A" || grade === "B") {

resultEl.style.color = "green";
} else if (grade === "C") {
resultEl.style.color = "orange";
} else {
resultEl.style.color = "red";
}

// Display date and time when grade was checked
document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date();

return false;

}

// Generate random whole number from 0 to 100 in mark input
function randomMark() {

document.getElementById("mark").value = Math.floor(Math.random() * 101);

}

// Display grade range table starting from index 0
function showTable() {

let grades = ["A", "B", "C", "F"];
let ranges = ["80-100", "65-79", "50-64", "0-49"];
let tableHTML = "<table><tr><th>Grade</th><th>Mark Range</th></tr>";

for (let i = 0; i < grades.length; i++) {

tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
}

tableHTML += "</table>";
document.getElementById("tableContainer").innerHTML = tableHTML;

}