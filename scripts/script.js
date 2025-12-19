const toastContainer = document.getElementById("toastContainer");
const orderForm = document.getElementById("orderForm");
const orderActions = document.getElementById("orderActions");

/**
 * "Конструктор" уведомления
 * @param {string} title
 * @param {string} text
 * @param {"success"|"warning"|"error"} type
 */
function createNotification(title, text, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;

  const h = document.createElement("p");
  h.className = "toast__title";
  h.textContent = title;

  const btn = document.createElement("button");
  btn.className = "toast__close";
  btn.type = "button";
  btn.setAttribute("aria-label", "Close notification");
  btn.textContent = "×";

  const p = document.createElement("p");
  p.className = "toast__text";
  p.textContent = text;

  toast.append(h, btn, p);
  toastContainer.append(toast);

  const close = () => {
    toast.style.animation = "toast-out 160ms ease forwards";
    toast.addEventListener("animationend", () => toast.remove(), {
      once: true,
    });
  };

  btn.addEventListener("click", close);

  const timer = setTimeout(close, 3500);

  btn.addEventListener("click", () => clearTimeout(timer), { once: true });

  return toast;
}

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const fd = new FormData(orderForm);
  const product = fd.get("product");
  const qty = fd.get("qty");

  createNotification(
    "Успех",
    `Заказ успешно создан: ${product} (x${qty})`,
    "success"
  );

  orderActions.classList.remove("hidden");
  orderForm.reset();
});

orderActions.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-status]");
  if (!btn) return;

  const status = btn.dataset.status;

  if (status === "paid") {
    createNotification("Заказ", "Заказ оплачен", "success");
  } else if (status === "shipped") {
    createNotification("Заказ", "Заказ отправлен", "warning");
  } else if (status === "received") {
    createNotification("Заказ", "Заказ получен", "success");
  } else {
    createNotification("Ошибка", "Неизвестный статус", "error");
  }
});
