document.addEventListener("DOMContentLoaded", renderGrid);

const screen = document.querySelector(".container");
const screenSize = parseFloat(window.getComputedStyle(screen).width);
let gridSize = 16;
let blankScreen = true;
let eraser = false;
let monochrome = true;
let colored = false;
let gridStat = `${gridSize} x ${gridSize}`;
let toolStat = `🖌️`;
let modeStat = `⬛`;

screen.addEventListener("mousedown", (event) => {
  event.preventDefault();
  if (event.target.classList.contains("pixel") && event.buttons === 1) {
    draw(event.target);
  }
});
window.addEventListener("mouseup", () => (isDrawing = false));

function draw(elem) {
  if (blankScreen) {
    blankScreen = false;
  }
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
  const pixDim = 100 / gridSize;
  const pixDensity = Math.pow(gridSize, 2);

  for (let i = 0; i < pixDensity; i++) {
    const pixel = document.createElement("div");
    pixel.style.width = `${pixDim}%`;
    pixel.style.height = `${pixDim}%`;
    pixel.className = "pixel";
    pixel.dataset.erased = false;
    screen.appendChild(pixel);
    pixel.addEventListener("mouseover", (event) => {
      if (event.buttons === 1) {
        draw(pixel);
      }
    });
  }
  gridStat = `${gridSize} x ${gridSize}`;
  updateStatus();
}

function updateGridSize() {
  let newSize = prompt("Enter new grid size between 1 - 100 ");
  if (
    newSize != null &&
    newSize.trim() != "" &&
    !Number.isNaN(Number(newSize))
  ) {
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
  brush();
}

function erase() {
  eraser = true;
  toolStat = `<svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"
            />
            <path d="M22 21H7" />
            <path d="m5 11 9 9" />
          </svg>`;
  updateStatus();
}

function brush() {
  eraser = false;
  toolStat = `🖌️`;
  updateStatus();
}

function changeDrawMode() {
  if (monochrome) {
    monochrome = false;
    colored = true;
    modeStat = `🌈`;
  } else {
    colored = false;
    monochrome = true;
    modeStat = `⬛`;
  }
  updateStatus();
}

function updateStatus() {
  const grid = document.querySelector("#grid");
  const tool = document.querySelector("#tool");
  const mode = document.querySelector("#mode");

  grid.textContent = `Grid: ${gridStat}`;
  tool.innerHTML = `<span>Tool: </span> ${toolStat}`;
  mode.textContent = `Mode: ${modeStat}`;
}

function showBorders() {
  const pixels = document.querySelectorAll(".pixel");
  for (let each of pixels) {
    each.classList.toggle("border");
  }
}
