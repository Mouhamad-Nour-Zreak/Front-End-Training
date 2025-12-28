const products = [
  {
    id: 0,
    image: "./assets/img/p1.png",
    title: "VS Pace Mens Trainers",
    price: 120,
    discount: 50
  },
  {
    id: 1,
    image: "./assets/img/p2.png",
    title: "Infernus V3",
    price: 100,
    discount: 0
  },
  {
    id: 2,
    image: "./assets/img/p3.png",
    title: "Alpha All-Purpose Gen Z",
    price: 20,
    discount: 30
  },
  {
    id: 3,
    image: "./assets/img/p4.png",
    title: "A11 Sky",
    price: 20,
    discount: 15
  },
  {
    id: 4,
    image: "./assets/img/p5.png",
    title: "Urban Tracks ",
    price: 100,
    discount: 0
  },
  {
    id: 5,
    image: "./assets/img/p6.png",
    title: "Court Vision",
    price: 20,
    discount: 0
  },
  {
    id: 6,
    image: "./assets/img/p7.png",
    title: "Classic Core 99",
    price: 20,
    discount: 15
  },
  {
    id: 7,
    image: "./assets/img/p8.png",
    title: "Quick Pace V2",
    price: 100,
    discount: 10
  },
  {
    id: 8,
    image: "./assets/img/p9.png",
    title: "Air Max T6 Waterproof ",
    price: 20,
    discount: 0
  },
  {
    id: 9,
    image: "./assets/img/p10.png",
    title: "High Breed F2",
    price: 20,
    discount: 40
  }
];

const allProducts = document.getElementById("all-products");
const searchInput = document.getElementById("search");
const cartIcon = document.getElementById("cartIcon");
const cart = document.getElementById("cart");
const overlay = document.getElementById("overlay");
const cartItem = document.getElementById("cartItem");
const totalElement = document.getElementById("total");
const countElement = document.getElementById("count");

let cartItems = [];

function renderProducts(productsToRender) {
  allProducts.innerHTML = "";
  productsToRender.forEach(product => {
    const newPrice = product.price - product.price * product.discount / 100;
    const productBox = document.createElement("div");
    productBox.classList.add("box");
    productBox.innerHTML = `
      ${product.discount > 0
        ? `<span class="discount">${product.discount}% OFF</span>`
        : ""}
      <div class="img-box">
        <img class="images" src="${product.image}" />
      </div>
      <div class="bottom">
        <p>${product.title}</p>
        <div>
          <span>${newPrice.toFixed(2)}$</span>
          ${product.discount > 0
            ? `<del>${product.price.toFixed(2)}$</del>`
            : ""}
        </div>
        <button>Add to cart</button>
      </div>
    `;
    productBox.querySelector("button").addEventListener("click", () => {
      addToCart(product);
    });
    allProducts.appendChild(productBox);
  });
}

function renderCartItems() {
  cartItem.innerHTML = "";
  if (cartItems.length === 0) {
    cartItem.innerHTML = "Your cart is empty";
  } else {
    cartItems.forEach(item => {
      const cartItemBox = document.createElement("div");
      cartItemBox.classList.add("cart-item");
      const newPrice = item.price - item.price * item.discount / 100;
      cartItemBox.innerHTML = `
        <div class="rowImg">
          <img class="rowimg" src="${item.image}">
        </div>
        <p style="font-size:12px;">${item.title}</p>
        <h2 style="font-size: 15px;">${(newPrice * item.quantity).toFixed(
          2
        )}$</h2>
        <div>
        <span>${item.quantity}</span>
        </div>
        <img src="./assets/img/delete-icon.svg" class="delete-icon" data-id="${item.id}" />
      `;
      cartItem.appendChild(cartItemBox);
    });
  }

  const total = cartItems.reduce(
    (acc, item) =>
      acc + (item.price - item.price * item.discount / 100) * item.quantity,
    0
  );
  totalElement.textContent = `$${total.toFixed(2)}`;
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  countElement.textContent = totalItems;
}

function addToCart(product) {
  const existingItem = cartItems.find(item => item.id === product.id);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cartItems.push({ ...product, quantity: 1 });
  }
  renderCartItems();
}

function removeFromCart(productId) {
  const existingItem = cartItems.find(item => item.id === productId);
  if (existingItem.quantity > 1) {
    existingItem.quantity--;
  } else {
    cartItems = cartItems.filter(item => item.id !== productId);
  }
  renderCartItems();
}

cartIcon.addEventListener("click", () => {
  cart.style.display = "block";
  overlay.style.display = "block";
});

overlay.addEventListener("click", () => {
  cart.style.display = "none";
  overlay.style.display = "none";
});

searchInput.addEventListener("keyup", e => {
  const searchTerm = e.target.value.toLowerCase();
  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchTerm)
  );
  renderProducts(filteredProducts);
});

cartItem.addEventListener("click", e => {
  if (e.target.classList.contains("delete-icon")) {
    const productId = parseInt(e.target.dataset.id);
    removeFromCart(productId);
  }
});

renderProducts(products);
renderCartItems();
