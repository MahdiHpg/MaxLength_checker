let $ = document;

const userNameInput = $.getElementById("userName");
const checkerSpan = $.getElementById("checker");
const checkerMsgSpan = $.getElementById("checkerMsg");
const charactersCount = 20;

function checkInputLength() {
  let inputLength = userNameInput.value.length;

  checkerSpan.innerHTML = charactersCount - inputLength;

  if (inputLength === charactersCount) {
    checkerMsgSpan.innerHTML = "تعداد کاراکتر : تمام";
  } else {
    checkerMsgSpan.innerHTML = "";
  }
}

function focusHandler() {
  userNameInput.style.outline = "#7fffd4";
  userNameInput.style.border = "3px solid #06855a";
}
function blurHandler() {
  userNameInput.style.outline = "#000";
  userNameInput.style.border = "1px solid #000";
}

userNameInput.addEventListener("focus", focusHandler);
userNameInput.addEventListener("blur", blurHandler);
userNameInput.addEventListener("keyup", checkInputLength);
