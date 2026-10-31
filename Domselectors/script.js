function findId() {
  let element = document.getElementById("myId");

  element.style.background = "yellow";

  document.getElementById("result").innerHTML =
    "getElementById found: " + element.innerText;
}
findId();

function findClass() {
  let elements = document.getElementsByClassName("item");
  for (let i = 0; i < elements.length; i++) {
    elements[i].style.background = "lightblue";
  }
  document.getElementById("result").innerHTML =
    "getElementsByClassName found: " + elements.length + " elements";
}
findClass();


function findTag() {
  let elements = document.getElementsByTagName("div");
  for (let i = 0; i < elements.length; i++) {
    elements[i].style.background = "tomato";
  }
  document.getElementById("result").innerHTML =
    "getElementsByTagName found: " + elements.length + " div elements";
}
findTag();

function queryOne() {
  let element = document.querySelector(".fruit");

  element.style.background = "orange";
  document.getElementById("result").innerHTML =
    "querySelector found first element with class fruit";
}
queryOne();

function queryAll() {
  let elements = document.querySelectorAll(".item");

  elements.forEach(function (el) {
    el.style.background = "pink";
  });

  document.getElementById("result").innerHTML =
    "querySelectorAll found: " + elements.length + " elements";
}
queryAll();
