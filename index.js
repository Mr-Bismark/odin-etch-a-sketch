document.addEventListener("DOMContentLoaded", renderGrid);

const screen = document.querySelector(".container");
const screenSize = parseFloat(window.getComputedStyle(screen).width);
let gridSize = 16;
let blankScreen = true;
let eraser = false;
let monochrome = true;
let colored = false;

function draw(event) {
  if (blankScreen) {
    blankScreen = false;
  }
  const elem = event.currentTarget;
  const currOpac = parseFloat(elem.dataset.opacity ?? 1);
  const newOpac = Math.max(0, +(currOpac - 0.1).toFixed(1));
  if (elem.dataset.erased === "true") {
    elem.dataset.opacity = 1;
  } else {
    elem.dataset.opacity = newOpac;
  }

  if (eraser) {
    if (!blankScreen) {
      elem.style.backgroundColor = "white";
      elem.dataset.erased = true;
    }
  } else {
    elem.style.backgroundColor = updateColor(newOpac);
    elem.dataset.erased = false;
  }
}

function renderGrid() {
  screen.replaceChildren();
  const pixDim = screenSize / gridSize;
  const pixDensity = Math.pow(gridSize, 2);

  for (let i = 0; i < pixDensity; i++) {
    const pixel = document.createElement("div");
    pixel.style.width = `${pixDim}px`;
    pixel.style.height = `${pixDim}px`;
    pixel.className = "pixel";
    pixel.dataset.erased = false;
    screen.appendChild(pixel);
    pixel.addEventListener("mouseover", draw);
    pixel.addEventListener("dblclick", clearScreen);
  }
}

function updateGridSize() {
  let newSize = prompt("Enter new grid size between 1 - 100 ");
  if (newSize != null && newSize.trim() != "" && !Number.isNaN(newSize)) {
    newSize = Number(newSize);

    if (newSize > 100 || newSize < 1) {
      alert("Enter a value between 1 - 100");
    } else {
      gridSize = newSize;

      renderGrid();
    }
  } else {
    alert("Invalid size");
  }
}

function updateColor(opacity) {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  if (colored) {
    return `rgba(${r},${g},${b},${opacity})`;
  }
  if (monochrome) {
    return `rgba(255, 255, 255,${opacity})`;
  }
}

function clearScreen() {
  if (!blankScreen) {
    renderGrid();
    blankScreen = true;
  }
}

function erase() {
  eraser = true;
}

function brush() {
  eraser = false;
}

function changeDrawMode() {
  if (monochrome) {
    monochrome = false;
    colored = true;
  } else {
    colored = false;
    monochrome = true;
  }
}
