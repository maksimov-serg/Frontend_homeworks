function createList(items) {
  const list = document.getElementById("list");

  items.forEach((itemText) => {
    const li = document.createElement("li");
    li.textContent = itemText + " ";

    const button = document.createElement("button");
    button.textContent = "Удалить";

    button.addEventListener("click", () => {
      li.remove();
    });

    li.appendChild(button);
    list.appendChild(li);
  });
}

const data = ["Элемент 1", "Элемент 2", "Элемент 3"];

createList(data);
