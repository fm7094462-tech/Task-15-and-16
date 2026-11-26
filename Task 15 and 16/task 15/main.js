document.addEventListener("DOMContentLoaded", () => {
  const buyButtons = document.querySelectorAll(".buy-btn");

  buyButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const card = event.target.closest(".product-card");
      const productName = card.querySelector("h3").textContent;
      alert(`You have successfully purchased: ${productName}!`);
    });
  });
});