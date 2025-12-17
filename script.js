const colors = ["#ff0000", "#00ff00", "#0000ff"];

function changeBackgroundColor(element) {
  setInterval(() => {
    const randomIndex = Math.floor(Math.random() * colors.length);
    element.style.backgroundColor = colors[randomIndex];
  }, 1000);
}

const box = document.getElementById("box");
changeBackgroundColor(box);
