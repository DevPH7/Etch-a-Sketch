const title = document.createElement("h1");
title.textContent = "Etch-a-Sketch";
document.body.appendChild(title);

const gridButtons = document.createElement("div");
gridButtons.classList.add("btnsContainer")
const newGrid = document.createElement("button");
newGrid.classList.add("btns");
newGrid.textContent = "New grid";
gridButtons.appendChild(newGrid);
const resetGrid = document.createElement("button");
resetGrid.classList.add("btns");
resetGrid.textContent = "Reset";
gridButtons.appendChild(resetGrid);
document.body.appendChild(gridButtons);

const gridContainer = document.querySelector(".gridContainer");
let gridSize = 16;

function createGrid(size) {
  gridContainer.textContent = "";
  const finalGridSize = size * size;
  let totalSquares = 100 / size;
  for (let i = 0; i < finalGridSize; i++) {
    const squares = document.createElement("div");
    squares.classList.add("gridItem");
    squares.style.height = `${totalSquares}%`;
    squares.style.width = `${totalSquares}%`;
    gridContainer.appendChild(squares);

    squares.addEventListener("mouseenter", () => {
      const bgColor = squareColor();
      squares.style.background = bgColor;
    });
  }
}

function squareColor() {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

newGrid.addEventListener("click", () => {
  const newSize = parseInt(prompt("Create a new grid with a value between 1 and 100."));

  if (isNaN(newSize) || newSize < 1 || newSize > 100) {
    alert("only numbers between 1 and 100 are allowed !");
    return
  }
  gridSize = newSize;
  createGrid(newSize);
});

resetGrid.addEventListener("click", () => {
  createGrid(gridSize);
})

createGrid(gridSize);
