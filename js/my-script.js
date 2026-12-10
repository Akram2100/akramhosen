// ===== MY JAVASCRIPT (written by Hosen Akram) =====
// This file is only used on the home page (index.html).

// 1) Welcome pop-up: shows a message when the home page finishes loading.
window.addEventListener("load", function () {
	alert("Welcome to my website! I am Hosen Akram, a CAD Designer (2D & 3D).");
});

// 2) My function: converts a length between millimetres and inches.
//    1 inch = 25.4 mm. CAD drawings use both units, so this is useful for me.
function convertUnits() {
	var number = parseFloat(document.getElementById("amount").value);   // the number the user typed
	var direction = document.getElementById("direction").value;         // which way to convert
	var answer = document.getElementById("result");                     // where we show the answer

	if (isNaN(number)) {
		answer.innerHTML = "Please type a number first.";
		return;
	}

	if (direction == "mm-to-inch") {
		answer.innerHTML = number + " mm = " + (number / 25.4).toFixed(2) + " inch";
	} else {
		answer.innerHTML = number + " inch = " + (number * 25.4).toFixed(2) + " mm";
	}
}
