const response = await fetch("./data.json");
const data = await response.json();
console.log(data);
//////////////////////////////////////////////////////////////////////

const dessertsContainer = document.querySelector(".desserts"); //// Created a variable name for the Desserts Division to work with
const cartContainer = document.querySelector(".cart-container"); //// Created a variable name for the Cart Divison to work with

let cartItems = []; //// Created an array for the items that will be added to Cart

const desserts = data //// Created a variable that will contain the data on each Dessert
  //// Creating the display structure or template using the data ////
  .map(
    (dessert) => `
        <div class="dessert" data-name="${dessert.name}">
          <img
            class="desktop w-full rounded-lg"
            src="${dessert.image.desktop}"
            alt="${dessert.name}"
          />
          <div class="buttons relative -mt-5 flex justify-center items-center">
            <button class="add-to-cart flex gap-1 border border-rose-900 border-shadow-lg rounded-3xl px-6 py-2.5 bg-white text-base hover:cursor-pointer">
              <img src="assets/images/icon-add-to-cart.svg" alt="cart-icon" />
              Add to Cart
            </button>
            <div class="hidden more-or-less flex gap-10 bg-rose-900 rounded-3xl px-2 py-3 text-base">
              <button class="subtract border-2 border-white px-1 rounded-4xl hover:cursor-pointer">
                <img src="assets/images/icon-decrement-quantity.svg" alt="decrement-icon" />
              </button>
                <p id="quantity"></p>
              <button class="add border-2 border-white px-1 rounded-4xl hover:cursor-pointer ">
                <img src="assets/images/icon-increment-quantity.svg" alt="increment-icon"/>
              </button>
            </div>
          </div>
          <div class="details my-5">
            <p class="text-gray-500">${dessert.category}</p>
            <h1>${dessert.name}</h1>
            <h2 class="price text-red-900 font-bold">$${dessert.price.toFixed(2)}</h2>
          </div>
        </div>
      `)
  .join(""); //// Joining all with nothing each of the cards

dessertsContainer.innerHTML = desserts; //// Letting the cards created to display in the Html Desserts division 

function updateCartUI() {
  const totalItems = cartItems.reduce((sum, items) => sum + items.quantity, 0)
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)


  if (cartItems.length === 0) {
    cartContainer.innerHTML = `
      <div class="empty-cart bg-white py-5 rounded-xl">
        <h1 class="text-rose-900 font-bold text-2xl px-4">
          Your Cart (${totalItems})
        </h1>
        <div class="flex flex-col justify-center items-center py-5">
          <img
            src="assets/images/illustration-empty-cart.svg"
            alt="images/illustration-empty-cart"
          />
          <p class="text-red-900">Your added items will appear here</p>
        </div>
      </div>
      `;
    return;
  }


  const itemsHTML = cartItems
    .map(
      (item) => `
        <div class="added-item py-5 font-bold">
          <h1 class="font-bold text-lg">${item.name}</h1>
          <button data-name="${item.name}" class="remove border-2 rounded-4xl p-1 float-right cursor-pointer">
            <img src="assets/images/icon-remove-item.svg" alt="remove">
          </button>
          <div class="amount flex gap-4 my-1 py-3 text-gray-500">
            <p class="text-rose-700 font-bold">${item.quantity}x</p>
            <p class="">@$${item.price.toFixed(2)}</p>
            <p class="font-bold text-red-900">$${(item.price * item.quantity).toFixed(2)}</p>
          </div>
          <hr class=" border-gray-300">
          
        </div>
    
      `
    )
    .join("");

  cartContainer.innerHTML = `
    <div class= "filled-cart bg-white px-6 py-5 rounded-xl flex flex-col ">
      <h1 class="text-rose-900 font-bold text-2xl">
        Your Cart (${totalItems})
      </h1>
      ${itemsHTML}
      <div class="flex justify-between items-center text-lg font-bold py-5">
        <span class="text-gray-500">Order Total</span>
        <span>$${totalPrice.toFixed(2)}</span>
      </div>
      <div class="bg-gray-200 flex justify-center gap-3 rounded-lg p-4">
        <img src="assets/images/icon-carbon-neutral.svg" alt="carbon-icon">
        <p>This is a carbon-neutral delivery</p>
      </div>
      <br>
      <button class="confirm-order bg-rose-700 rounded-4xl py-5 text-white hover:bg-red-900 hover:transition hover:delay-3s cursor-pointer">
        Confirm Order
      </button>
    </div>

    `;
  // Add remove button //

  const removeBtn = cartContainer.querySelectorAll(".remove");
  removeBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name");
      const card = document.querySelector(`[data-name="${name}"]`);

      cartItems = cartItems.filter((item) => item.name !== name);

      if (card) {
        card.querySelector(".add-to-cart").classList.remove("hidden");
        card.querySelector(".more-or-less").classList.add("hidden");
        card.querySelector("#quantity").textContent = "0";
      }

      updateCartUI()
    })
  })

  const confirmBtn = cartContainer.querySelector(".confirm-order");
    if (confirmBtn) {confirmBtn.addEventListener('click', () =>
    showOrderConfirmation(totalPrice)
  )}
}
const DessertCards = document.querySelectorAll(".dessert"); //// Creating a varible for all Dessert cards in the desserts division in order to make changes in all
                                                                
//// Making all buttons in each Dessert card work
DessertCards.forEach((card) => {
  const addToCart = card.querySelector(".add-to-cart"); //for the Add to Cart button
  const added = card.querySelector(".more-or-less"); //for the quantity area
    const addBtn = card.querySelector(".add"); //for the (+) button
    const subtractBtn = card.querySelector(".subtract"); //for the (-) button
    const typeQuantity = card.querySelector("#quantity"); //for the quantity display in-between the (-) and (+) buttons
  ;
  const name = card.getAttribute("data-name");
  const dessert = data.find((d) => d.name === name);

  let quantity = 0; // letting quantity start at 0 initially

  // Add to Cart button //
  addToCart.addEventListener("click", () => {
    quantity = 1; // letting quantity start at 1 after the button is clicked
    addToCart.classList.add("hidden"); // making it hide after being clicked
    added.classList.remove("hidden"); // and making the selecion area show
    typeQuantity.textContent = quantity; // Setting quantity to display in place of typeQuantity
   

    const existing = cartItems.find((item) => item.name === name); //
    if (existing) {
      existing.quantity++;
    } else {
      cartItems.push({
        name: dessert.name,
        price: dessert.price,
        quantity,
      })
    }
    updateCartUI();
  });

  // Increment //
  addBtn.addEventListener("click", () => {
    (quantity++), // plus 1 to quantity after the addBtn is clicked
      typeQuantity.textContent = quantity; // displaying that quantity in the typeQuantity area

    const item = cartItems.find((item) => item.name === name); //
    if (item) item.quantity = quantity;

    updateCartUI();
  });

  // Decrement //
  /////////////////////////////////////////////////////////////
  subtractBtn.addEventListener("click", () => {
    if (quantity > 0) {
      quantity--
      typeQuantity.textContent = quantity; //works 0nly when quantity is 1 to avoid a negative quantity
    }
    if (quantity === 0) {
      addToCart.classList.remove("hidden"); //to bring back the Add to Cart button which also means 0 quantity
      added.classList.add("hidden"); // and to hide the 
      cartItems = cartItems.filter((item) => item.name !== name)
    } else {
      const item = cartItems.find((item) => item.name === name);
      if (item) item.quantity = quantity; //
    }


    updateCartUI();
  });



});

updateCartUI();
/////////////////////////////////////////////////////////////////////
/////////////// Update Cart UI ///////////////////////////////////////

//////////////// Show Order Confirmation //////////////////////////////
function showOrderConfirmation(totalPrice) {
  const overlay = document.createElement("div");
  overlay.className = "fixed inset-0 bg-black/50 flex justify-center items-center z-50";

  const orderItemsHTML = cartItems
    .map((item) => {
      const dessertData = data.find((d) => d.name === item.name);
      return `
        <div class="flex items-center justify-between rounded-lg mb-2">
          <div class="flex items-center gap-3">
            <img src="${dessertData.image.thumbnail}" alt="${item.name}" class="w-12 h-12 rounded-lg" />
            <div>
              <h4 class="font-semibold">${item.name}</h4>
              <div class="flex gap-4">
                <p class="text-sm text-rose-700">
                  ${item.quantity}x
                </p>
                <p class="text-sm text-gray-500">
                  @$${item.price.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
          <p class="font-bold">
            $${(item.price * item.quantity).toFixed(2)}
          </p>
        </div>
        <hr class="border-gray-200 my-3">
      `;
    })
    .join("");

  overlay.innerHTML = `
    <div class="bg-white rounded-2xl shadow-lg p-6 max-w-md w-full">
      <img src="assets/images/icon-order-confirmed.svg" alt="Order confirmed" class="mb-4 w-10" />
      <h1 class="text-2xl font-bold mb-2">Order Confirmed</h1>
      <p class="text-gray-500 mb-4">We hope you enjoy your food!</p>
      <div class="bg-gray-50 p-4 rounded-lg mb-4 max-h-64 overflow-y-auto">
        ${orderItemsHTML}
      </div>
      <div class="flex justify-between items-center font-bold text-lg mb-6">
        <span class="bg-gray-50">Order Total</span>
        <span>$${totalPrice.toFixed(2)}</span>
      </div>
      <button id="newOrder" class="bg-rose-700 text-white w-full py-3 rounded-3xl hover:bg-rose-800">
        Start New Order
      </button>
    </div>
  `;

  document.body.appendChild(overlay);

  const newOrder = document.querySelector("#newOrder")
  newOrder.addEventListener("click", () => {
    
    cartItems = [];
    resetDessertCards();
    updateCartUI();
    overlay.remove();
  });

  function resetDessertCards(){
    const cards = document.querySelectorAll(".dessert");

    cards.forEach((card) => {
    card.querySelector(".add-to-cart").classList.remove("hidden");
    card.querySelector(".more-or-less").classList.add("hidden");
    card.querySelector("#quantity").textContent = "0";
    })

  }

}
//////////////////////////////////////////////////////////////////////









 




