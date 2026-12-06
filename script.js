// =================================
// SAVORIA CONTACT FORM VALIDATION
// =================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get form values
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    // Error message elements
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const messageError = document.getElementById("messageError");

    const successMessage = document.getElementById("successMessage");

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    // Name validation
    if (name === "") {
      nameError.textContent = "Please enter your full name.";
      isValid = false;
    } else if (!/^[A-Za-z ]+$/.test(name)) {
      nameError.textContent = "Please enter a valid name.";
      isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
      emailError.textContent = "Please enter your email address.";
      isValid = false;
    } else if (!emailPattern.test(email)) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    // Phone validation
    const phonePattern = /^(\+91[\s-]?)?[6-9]\d{9}$/;

    if (phone === "") {
      phoneError.textContent = "Please enter your phone number.";
      isValid = false;
    } else if (!phonePattern.test(phone)) {
      phoneError.textContent = "Enter a valid 10-digit Indian mobile number.";
      isValid = false;
    }

    // Message validation
    if (message === "") {
      messageError.textContent = "Please enter your message.";
      isValid = false;
    }

    // Successful submission
    if (isValid) {
      successMessage.textContent =
        "Thank you, " +
        name +
        "! Your message has been submitted successfully.";

      contactForm.reset();
    }
  });
}

/* ==========================================
   SAVORIA - ORDER CUSTOMIZATION & CART
========================================== */

document.addEventListener("DOMContentLoaded", function () {
  let activeOrder = [];
  let shoppingCart = JSON.parse(localStorage.getItem("savoriaCart")) || [];
  let viewingCart = false;

  const cartButton = document.getElementById("cartButton");
  const cartCount = document.getElementById("cartCount");

  function updateCartCount() {
    const count = shoppingCart.reduce((sum, item) => sum + item.quantity, 0);

    document.querySelectorAll("#cartCount").forEach(function (element) {
      element.textContent = count;
    });
  }

  // Create order modal
  const modal = document.createElement("div");
  modal.className = "cart-overlay";

  modal.innerHTML = `
      <div class="cart-modal">
  
        <div class="cart-header">
          <div>
            <p class="subtitle">SAVORIA</p>
            <h2>Your <span>Order</span></h2>
          </div>
          <button class="cart-close">&times;</button>
        </div>
  
        <div id="cart-items"></div>
  
        <div class="cart-empty" id="cart-empty">
          Your order is empty. Add something delicious!
        </div>
  
        <div class="cart-bill" id="cart-bill">
          <h3>Bill Details</h3>
  
          <div><span>Item Total</span><strong id="item-total">₹0</strong></div>
          <div><span>Taxes (Demo 5%)</span><strong id="tax-total">₹0</strong></div>
          <div><span>Delivery Fee (Demo)</span><strong id="delivery-total">₹0</strong></div>
  
          <div class="cart-grand-total">
            <span>Total Amount</span>
            <strong id="grand-total">₹0</strong>
          </div>
        </div>
  
        <div class="cart-actions">
          <button class="add-more-btn">Add More Items</button>
          <button class="add-cart-btn">Add to Cart</button>
          <button class="pay-now-btn">Pay Now</button>
        </div>
  
        <p class="cart-note">
          Demo checkout only. No actual payment will be processed.
        </p>
  
      </div>
    `;

  document.body.appendChild(modal);

  const cartItems = modal.querySelector("#cart-items");
  const emptyMessage = modal.querySelector("#cart-empty");
  const bill = modal.querySelector("#cart-bill");
  const addCartButton = modal.querySelector(".add-cart-btn");

  // Open and close modal
  function openModal() {
    renderOrder();
    modal.classList.add("active");
  }

  function closeModal() {
    modal.classList.remove("active");
  }

  modal.querySelector(".cart-close").addEventListener("click", closeModal);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) closeModal();
  });

  // Update navbar cart count
  function updateCartCount() {
    if (!cartCount) return;

    const count = shoppingCart.reduce((sum, item) => sum + item.quantity, 0);

    cartCount.textContent = count;
  }

  // Add selected item to current order
  function addItemToOrder(button) {
    const card = button.closest(".menu-card");

    if (!card) return;

    const name = card.querySelector("h3").textContent.trim();

    const priceText = card.querySelector(".menu-card-bottom span").textContent;

    const price = Number(priceText.replace(/[^\d.]/g, ""));

    const image = card.querySelector("img").src;

    const existingItem = activeOrder.find((item) => item.name === name);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      activeOrder.push({
        name: name,
        price: price,
        image: image,
        quantity: 1,
      });
    }

    openModal();
  }

  // Order Now buttons
  document.querySelectorAll(".order-btn").forEach((button) => {
    button.addEventListener("click", function () {
      if (activeOrder.length === 0) {
        viewingCart = false;
      }

      addItemToOrder(button);
    });
  });

  // Render order items
  function renderOrder() {
    cartItems.innerHTML = "";

    emptyMessage.style.display = activeOrder.length ? "none" : "block";

    bill.style.display = activeOrder.length ? "block" : "none";

    activeOrder.forEach(function (item, index) {
      const itemElement = document.createElement("div");
      itemElement.className = "cart-item";

      const image = document.createElement("img");
      image.src = item.image;
      image.alt = item.name;

      const details = document.createElement("div");
      details.className = "cart-item-details";

      const name = document.createElement("h3");
      name.textContent = item.name;

      const price = document.createElement("p");
      price.textContent = "₹" + item.price;

      const controls = document.createElement("div");
      controls.className = "quantity-controls";

      const minus = document.createElement("button");
      minus.textContent = "−";

      const quantity = document.createElement("strong");
      quantity.textContent = item.quantity;

      const plus = document.createElement("button");
      plus.textContent = "+";

      minus.addEventListener("click", function () {
        item.quantity--;

        if (item.quantity <= 0) {
          activeOrder.splice(index, 1);
        }

        renderOrder();
      });

      plus.addEventListener("click", function () {
        item.quantity++;
        renderOrder();
      });

      controls.append(minus, quantity, plus);
      details.append(name, price, controls);

      const itemTotal = document.createElement("strong");
      itemTotal.className = "cart-item-total";
      itemTotal.textContent = "₹" + item.price * item.quantity;

      itemElement.append(image, details, itemTotal);
      cartItems.appendChild(itemElement);
    });

    calculateBill();

    addCartButton.textContent = viewingCart ? "Update Cart" : "Add to Cart";
  }

  // Calculate bill
  function calculateBill() {
    const subtotal = activeOrder.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const tax = Math.round(subtotal * 0.05);
    const delivery = activeOrder.length ? 30 : 0;
    const total = subtotal + tax + delivery;

    modal.querySelector("#item-total").textContent = "₹" + subtotal;
    modal.querySelector("#tax-total").textContent = "₹" + tax;
    modal.querySelector("#delivery-total").textContent = "₹" + delivery;
    modal.querySelector("#grand-total").textContent = "₹" + total;
  }

  // Add More Items
  modal.querySelector(".add-more-btn").addEventListener("click", function () {
    viewingCart = false;
    closeModal();

    // Select another item from the menu.
    // The existing order will be retained.
  });

  // Add to Cart / Update Cart
  addCartButton.addEventListener("click", function () {
    if (!activeOrder.length) {
      alert("Please select an item first!");
      return;
    }

    if (viewingCart) {
      // Update existing cart after quantity changes
      shoppingCart = activeOrder.map((item) => ({ ...item }));
    } else {
      // Merge newly selected items with existing cart
      activeOrder.forEach(function (newItem) {
        const existingItem = shoppingCart.find(
          (item) => item.name === newItem.name
        );

        if (existingItem) {
          existingItem.quantity += newItem.quantity;
        } else {
          shoppingCart.push({ ...newItem });
        }
      });
    }

    // Save cart across all pages
    localStorage.setItem("savoriaCart", JSON.stringify(shoppingCart));

    updateCartCount();

    activeOrder = [];
    viewingCart = false;

    closeModal();

    alert("Your items have been added to the SAVORIA cart!");
  });

  // Open navbar cart
  if (cartButton) {
    cartButton.addEventListener("click", function () {
      if (!shoppingCart.length) {
        alert("Your cart is empty. Please add some items first.");
        return;
      }

      activeOrder = shoppingCart.map((item) => ({ ...item }));
      viewingCart = true;

      openModal();
    });
  }

  // Demo checkout
  modal.querySelector(".pay-now-btn").addEventListener("click", function () {
    if (!activeOrder.length) {
      alert("Please add items before checkout!");
      return;
    }

    const total = modal.querySelector("#grand-total").textContent;

    alert(
      "Thank you for choosing SAVORIA!\n\n" +
        "Your demo order total is " +
        total +
        ".\n\nNo actual payment was processed."
    );

    shoppingCart = [];
    activeOrder = [];
    viewingCart = false;

    localStorage.removeItem("savoriaCart");

    updateCartCount();
    renderCart();
    closeModal();
  });

  updateCartCount();
});
