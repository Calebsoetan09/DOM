const plusButtons = document.querySelectorAll(".fa-plus-circle");
const minusButtons = document.querySelectorAll(".fa-minus-circle");

document.addEventListener("DOMContentLoaded", function () {
  const totalPriceSpan = document.querySelector(".total");

  // FUNCTION TO UPDATE TOTAL PRICE
  function updateTotalPrice() {
    let total = 0;
    document.querySelectorAll(".card").forEach(function (card) {
      const unitPrice = Number(
        card.querySelector(".unit-price").textContent.replace("$", "").trim()
      );
      const quantity = Number(card.querySelector(".quantity").textContent);
      total += unitPrice * quantity;
    });
    totalPriceSpan.textContent = total + " $";
  }

  // PLUS BUTTON
  document.querySelectorAll(".fa-plus-circle").forEach(function (plusBtn) {
    plusBtn.addEventListener("click", function () {
      const container = plusBtn.parentElement;
      const quantitySpan = container.querySelector(".quantity");

      quantitySpan.textContent = Number(quantitySpan.textContent) + 1;
      updateTotalPrice();
    });
  });

  // MINUS BUTTON
  document.querySelectorAll(".fa-minus-circle").forEach(function (minusBtn) {
    minusBtn.addEventListener("click", function () {
      const container = minusBtn.parentElement;
      const quantitySpan = container.querySelector(".quantity");

      let quantity = Number(quantitySpan.textContent);
      if (quantity > 0) {
        quantitySpan.textContent = quantity - 1;
      }
      updateTotalPrice();
    });
  });

  // DELETE BUTTON
  document.querySelectorAll(".fa-trash-alt").forEach(function (trashBtn) {
    trashBtn.addEventListener("click", function () {
      const cardBody = trashBtn.closest(".card-body");
      cardBody.remove();
      updateTotalPrice();
    });
  });

  // LIKE BUTTON
  document.querySelectorAll(".fa-heart").forEach(function (heart) {
    heart.addEventListener("click", function () {
      heart.classList.toggle("liked");
    });
  });
});

const totalPriceSpan = document.querySelector(".total");

// UPDATE TOTAL PRICE
function updateTotalPrice() {
  let total = 0;

  document.querySelectorAll(".card").forEach(function (card) {
    const unitPrice = Number(
      card.querySelector(".unit-price").textContent.replace("$", "").trim()
    );

    const quantity = Number(
      card.querySelector(".quantity").textContent
    );

    total += unitPrice * quantity;
  });

  totalPriceSpan.textContent = total + " $";
}

// PLUS BUTTON
document.querySelectorAll(".fa-plus-circle").forEach(function (plusBtn) {
  plusBtn.addEventListener("click", function () {
    const quantitySpan = plusBtn.nextElementSibling;
    quantitySpan.textContent = Number(quantitySpan.textContent) + 1;

    updateTotalPrice();
  });
});

// MINUS BUTTON
document.querySelectorAll(".fa-minus-circle").forEach(function (minusBtn) {
  minusBtn.addEventListener("click", function () {
    const quantitySpan = minusBtn.previousElementSibling;
    let quantity = Number(quantitySpan.textContent);

    if (quantity > 0) {
      quantitySpan.textContent = quantity - 1;
    }

    updateTotalPrice();
  });
});

// DELETE BUTTON
document.querySelectorAll(".fa-trash-alt").forEach(function (trashBtn) {
  trashBtn.addEventListener("click", function () {
    const cardBody = trashBtn.closest(".card-body");
    cardBody.remove();

    updateTotalPrice();
  });
});

// LIKE BUTTON
document.querySelectorAll(".fa-heart").forEach(function (heart) {
  heart.addEventListener("click", function () {
    heart.classList.toggle("liked");
  });
});