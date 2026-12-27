const screen = document.querySelector(".container");
const screenSize = parseFloat(window.getComputedStyle(screen).width);
const pixDensity = Math.pow(16, 2);

for (let i = 0; i < pixDensity; i++) {
  const pixel = document.createElement("div");
  pixel.style.width = `${screenSize / 16}px`;
  pixel.style.height = `${screenSize / 16}px`;
  pixel.style.opacity = 1;
  pixel.className = "pixel";
  screen.appendChild(pixel);
  pixel.addEventListener("mouseover", dim);
}

function dim(event) {
  const elem = event.currentTarget;
  const currOpac = parseFloat(window.getComputedStyle(elem).opacity);
  const newOpac = Math.max(0, currOpac - 0.1);
  elem.style.opacity = newOpac;
}
