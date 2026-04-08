// initialise cursor position
let mousePos = { x: 0, y: 0 };
let elPos = { x: 0, y: 0 };

// get window size
let windowWidth = window.innerWidth;
let windowHeight = window.innerHeight;


const stars1 = document.querySelector(".stars-1");
const stars2 = document.querySelector(".stars-2");
const clouds = document.querySelector(".clouds");
const bat1 = document.querySelector(".bat-1");
const bat2 = document.querySelector(".bat-2");
const bat3 = document.querySelector(".bat-3");

window.addEventListener("mousemove", mousemove);

function mousemove(e) {
  mousePos = { x: e.clientX, y: e.clientY };
  followMouse(stars1, 50);
  followMouse(stars2, -50);
  followMouse(clouds, -20);
  followMouse(bat1, 10);
  followMouse(bat2, 15);
  followMouse(bat3, 5);
}



function followMouse(el, t) {
  const elOffset = el.getBoundingClientRect();
  const centerX = elOffset.x + elOffset.width / 2;
  const centerY = elOffset.y + elOffset.height / 2;
  const targetX = Math.round((mousePos.x - centerX) * 100 / windowWidth);
  const targetY = Math.round((mousePos.y - centerY) * 100 / windowHeight);
  el.style.setProperty('--x', targetX / t);
  el.style.setProperty('--y', targetY / t);
}