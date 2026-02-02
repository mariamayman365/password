let input = document.querySelector("input");
let img = document.querySelector("img");



img.addEventListener("click", function () {


  if (input.type === "password") {
    input.type = "text";
    img.classList.remove("hide");
    img.classList.add("show");
  } else {
    input.type = "password";
    img.classList.remove("show");
    img.classList.add("hide");
  }
});

// منع كليك يمين بالماوس

document.addEventListener("contextmenu", function (e) {
  e.preventDefault();
});















