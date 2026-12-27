const screen = document.querySelector(".container");
const screenSize = parseFloat(window.getComputedStyle(screen).width);
let gridSize = 16;
let pixDim = screenSize / gridSize;
let pixDensity = Math.pow(gridSize, 2);

function dim(event) {
  const elem = event.currentTarget;
  const currOpac = parseFloat(window.getComputedStyle(elem).opacity);
  const newOpac = Math.max(0, currOpac - 0.1);
  elem.style.opacity = newOpac;
}

function renderGrid() {
  for (let i = 0; i < pixDensity; i++) {
    const pixel = document.createElement("div");
    pixel.style.width = `${pixDim}px`;
    pixel.style.height = `${pixDim}px`;
    pixel.style.opacity = 1;
    pixel.className = "pixel";
    screen.appendChild(pixel);
    pixel.addEventListener("mouseover", dim);
  }
}

function updateGridSize() {}

document.addEventListener("DOMContentLoaded", renderGrid);
