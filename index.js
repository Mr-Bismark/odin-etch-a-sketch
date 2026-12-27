document.addEventListener("DOMContentLoaded", renderGrid);

const screen = document.querySelector(".container");
const screenSize = parseFloat(window.getComputedStyle(screen).width);
let gridSize = 16;
let firstRender = true;

function dim(event) {
  const elem = event.currentTarget;
  const currOpac = parseFloat(window.getComputedStyle(elem).opacity);
  const newOpac = Math.max(0, currOpac - 0.1);
  elem.style.opacity = newOpac;
}

function renderGrid() {
  if (!firstRender) {
    screen.replaceChildren();
    let pixDim = screenSize / gridSize;
    let pixDensity = Math.pow(gridSize, 2);

    for (let i = 0; i < pixDensity; i++) {
      const pixel = document.createElement("div");
      pixel.style.width = `${pixDim}px`;
      pixel.style.height = `${pixDim}px`;
      pixel.style.opacity = 1;
      pixel.className = "pixel";
      screen.appendChild(pixel);
      pixel.addEventListener("mouseover", dim);
    }
  } else {
    let pixDim = screenSize / gridSize;
    let pixDensity = Math.pow(gridSize, 2);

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

  firstRender = false;
}

function updateGridSize() {
  let newSize = prompt("Enter new grid size: ");
  if (newSize != null && newSize.trim() != "" && !Number.isNaN(newSize)) {
    newSize = Number(newSize);

    if (newSize > 100) {
      alert("Size is too big. Enter something between 1 - 100");
    } else {
      gridSize = newSize;

      renderGrid();
    }
  } else {
    alert("Invalid size");
  }
}

function updateColor(opacity) {
  const r = Math.ceil(Math.random() * 255);
  const g = Math.ceil(Math.random() * 255);
  const b = Math.ceil(Math.random() * 255);

  const rgba = `rgba(${r},${g},${b},${opacity})`;
  return rgba;
}
