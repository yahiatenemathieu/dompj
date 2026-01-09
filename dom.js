const cards = document.querySelectorAll(".card");
const totalPriceElement = document.querySelector(".total");

function updateTotalPrice() {
  let total = 0;
  const currentCards = document.querySelectorAll(".card");

  currentCards.forEach((card) => {
    const unitPrice = parseInt(card.querySelector(".unit-price").innerText.replace('$', ''));
    const quantity = parseInt(card.querySelector(".quantity").innerText);
    total += unitPrice * quantity;
  });

  totalPriceElement.innerText = total + " $";
}

cards.forEach((card) => {
  const plusBtn = card.querySelector(".fa-plus-circle");
  const minusBtn = card.querySelector(".fa-minus-circle");
  const deleteBtn = card.querySelector(".fa-trash-alt");
  const heartBtn = card.querySelector(".fa-heart");
  const quantitySpan = card.querySelector(".quantity");

  plusBtn.addEventListener("click", () => {
    quantitySpan.innerText = parseInt(quantitySpan.innerText) + 1;
    updateTotalPrice();
  });

  minusBtn.addEventListener("click", () => {
    let currentQty = parseInt(quantitySpan.innerText);
    if (currentQty > 0) {
      quantitySpan.innerText = currentQty - 1;
      updateTotalPrice();
    }
  });

  deleteBtn.addEventListener("click", () => {

    card.closest(".card-body").remove();
    updateTotalPrice();
  });


  heartBtn.addEventListener("click", () => {
    if (heartBtn.style.color === "red") {
      heartBtn.style.color = "black";
    } else {
      heartBtn.style.color = "red";
    }
  });
});

updateTotalPrice(); 
