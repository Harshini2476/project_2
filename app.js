var maxChars = 200;

var textarea = document.getElementById("message");
var counterEl = document.getElementById("counter");
var warningEl = document.getElementById("warning");

function updateCounter() {
  var currentLength = textarea.value.length;
  var remaining = maxChars - currentLength;

  counterEl.innerHTML = currentLength + "/" + maxChars + " characters (" + remaining + " remaining)";

  if (currentLength >= maxChars) {
    textarea.className = "limit-reached";
    warningEl.innerHTML = "Character limit reached. You cannot type more.";
  } else {
    textarea.className = "";
    warningEl.innerHTML = "";
  }
}

updateCounter
