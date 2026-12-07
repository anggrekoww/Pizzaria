
const toppingButtons = document.querySelectorAll(".topping-btn");
const pizzaToppings = document.querySelector(".pizza-toppings");

const undoBtn = document.querySelector("#undo-btn");
const resetBtn = document.querySelector("#reset-btn");
const totalPrice = document.querySelector("#total-price");

const basePrice = 50000;
let currentPrice = basePrice;

const toppingPrices = {
  pepperoni: 45000,
  beef: 42000,
  bacon: 50000,
  ham: 48000,
  sausage: 38000,
  mushroom: 32000,
  onion: 20000,
  pepper: 22000,
  olive: 20000,
  corn: 25000,
  basil: 15000,
  cheese: 40000
};

const toppingImages = {
  pepperoni: "pep.png",
  beef: "beef.png",
  bacon: "bacon.png",
  ham: "ham.png",
  sausage: "sausage.png",
  mushroom: "mushroom.png",
  onion: "redOnion.png",
  pepper: "bellPepper.png",
  olive: "olive.png",
  corn: "corn.png",
  basil: "basil.png",
  cheese: "cheese.png"
};

function updatePrice() {
  totalPrice.textContent = currentPrice.toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  });
}

toppingButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const topping = button.dataset.topping;

    const toppingImg = document.createElement("img");

    toppingImg.src = `img/${toppingImages[topping]}`;
    toppingImg.alt = topping;

    toppingImg.dataset.price = toppingPrices[topping];

    pizzaToppings.appendChild(toppingImg);

    currentPrice += toppingPrices[topping];

    updatePrice();
  });
});

undoBtn.addEventListener("click", function () {
  const lastTopping = pizzaToppings.lastElementChild;

  if (lastTopping) {
    currentPrice -= Number(lastTopping.dataset.price);
    lastTopping.remove();
    updatePrice();
  }
});

resetBtn.addEventListener("click", function () {
  pizzaToppings.innerHTML = "";
  currentPrice = basePrice;
  updatePrice();
});
