const products = [
  // Fruits
  {id:1,name:"Fresh Apples",category:"Fruits",price:160,unit:"1 kg",emoji:"🍎"},
  {id:2,name:"Banana",category:"Fruits",price:50,unit:"1 dozen",emoji:"🍌"},
  {id:3,name:"Fresh Mango",category:"Fruits",price:100,unit:"1 kg",emoji:"🥭"},
  {id:4,name:"Orange",category:"Fruits",price:90,unit:"1 kg",emoji:"🍊"},
  {id:5,name:"Green Grapes",category:"Fruits",price:100,unit:"500 g",emoji:"🍇"},
  {id:6,name:"Watermelon",category:"Fruits",price:40,unit:"1 piece",emoji:"🍉"},
  {id:7,name:"Papaya",category:"Fruits",price:60,unit:"1 piece",emoji:"🍈"},
  {id:8,name:"Pomegranate",category:"Fruits",price:140,unit:"1 kg",emoji:"❤️"},

  // Vegetables
  {id:9,name:"Tomato",category:"Vegetables",price:35,unit:"1 kg",emoji:"🍅"},
  {id:10,name:"Potato",category:"Vegetables",price:30,unit:"1 kg",emoji:"🥔"},
  {id:11,name:"Onion",category:"Vegetables",price:40,unit:"1 kg",emoji:"🧅"},
  {id:12,name:"Carrot",category:"Vegetables",price:60,unit:"1 kg",emoji:"🥕"},
  {id:13,name:"Green Chilli",category:"Vegetables",price:40,unit:"250 g",emoji:"🌶️"},
  {id:14,name:"Cucumber",category:"Vegetables",price:35,unit:"500 g",emoji:"🥒"},
  {id:15,name:"Cauliflower",category:"Vegetables",price:45,unit:"1 piece",emoji:"🥦"},
  {id:16,name:"Cabbage",category:"Vegetables",price:35,unit:"1 piece",emoji:"🥬"},
  {id:17,name:"Brinjal",category:"Vegetables",price:40,unit:"500 g",emoji:"🍆"},
  {id:18,name:"Ladies Finger",category:"Vegetables",price:45,unit:"500 g",emoji:"🥬"},
  {id:19,name:"Spinach",category:"Vegetables",price:25,unit:"1 bunch",emoji:"🌿"},
  {id:20,name:"Lemon",category:"Vegetables",price:30,unit:"250 g",emoji:"🍋"},

  // Rice and grains
  {id:21,name:"Regular Rice",category:"Rice & Grains",price:60,unit:"1 kg",emoji:"🍚"},
  {id:22,name:"Basmati Rice",category:"Rice & Grains",price:120,unit:"1 kg",emoji:"🍚"},
  {id:23,name:"Wheat Flour",category:"Rice & Grains",price:45,unit:"1 kg",emoji:"🌾"},
  {id:24,name:"Ragi Flour",category:"Rice & Grains",price:55,unit:"1 kg",emoji:"🌾"},
  {id:25,name:"Jowar",category:"Rice & Grains",price:50,unit:"1 kg",emoji:"🌾"},
  {id:26,name:"Poha",category:"Rice & Grains",price:45,unit:"1 kg",emoji:"🥣"},
  {id:27,name:"Sooji / Rava",category:"Rice & Grains",price:40,unit:"1 kg",emoji:"🥣"},
  {id:28,name:"Maida",category:"Rice & Grains",price:38,unit:"1 kg",emoji:"🌾"},

  // Pulses
  {id:29,name:"Toor Dal",category:"Pulses",price:150,unit:"1 kg",emoji:"🫘"},
  {id:30,name:"Moong Dal",category:"Pulses",price:120,unit:"1 kg",emoji:"🫘"},
  {id:31,name:"Chana Dal",category:"Pulses",price:90,unit:"1 kg",emoji:"🫘"},
  {id:32,name:"Urad Dal",category:"Pulses",price:130,unit:"1 kg",emoji:"🫘"},
  {id:33,name:"Rajma",category:"Pulses",price:140,unit:"1 kg",emoji:"🫘"},
  {id:34,name:"Kabuli Chana",category:"Pulses",price:110,unit:"1 kg",emoji:"🫘"},
  {id:35,name:"Green Moong",category:"Pulses",price:100,unit:"1 kg",emoji:"🫘"},

  // Dairy
  {id:36,name:"Fresh Milk",category:"Dairy",price:30,unit:"500 ml",emoji:"🥛"},
  {id:37,name:"Curd",category:"Dairy",price:35,unit:"500 g",emoji:"🥣"},
  {id:38,name:"Butter",category:"Dairy",price:58,unit:"100 g",emoji:"🧈"},
  {id:39,name:"Paneer",category:"Dairy",price:90,unit:"200 g",emoji:"🧀"},
  {id:40,name:"Cheese Slices",category:"Dairy",price:120,unit:"200 g",emoji:"🧀"},
  {id:41,name:"Ghee",category:"Dairy",price:180,unit:"500 ml",emoji:"🫙"},

  // Oils and masala
  {id:42,name:"Sunflower Oil",category:"Oil & Masala",price:145,unit:"1 litre",emoji:"🫗"},
  {id:43,name:"Groundnut Oil",category:"Oil & Masala",price:180,unit:"1 litre",emoji:"🫙"},
  {id:44,name:"Coconut Oil",category:"Oil & Masala",price:160,unit:"500 ml",emoji:"🥥"},
  {id:45,name:"Turmeric Powder",category:"Oil & Masala",price:35,unit:"100 g",emoji:"🟡"},
  {id:46,name:"Red Chilli Powder",category:"Oil & Masala",price:45,unit:"100 g",emoji:"🌶️"},
  {id:47,name:"Garam Masala",category:"Oil & Masala",price:55,unit:"100 g",emoji:"🫙"},
  {id:48,name:"Cumin Seeds",category:"Oil & Masala",price:40,unit:"100 g",emoji:"🌿"},
  {id:49,name:"Mustard Seeds",category:"Oil & Masala",price:25,unit:"100 g",emoji:"🌱"},
  {id:50,name:"Salt",category:"Oil & Masala",price:25,unit:"1 kg",emoji:"🧂"},

  // Snacks
  {id:51,name:"Potato Chips",category:"Snacks",price:20,unit:"1 pack",emoji:"🍟"},
  {id:52,name:"Biscuits",category:"Snacks",price:30,unit:"1 pack",emoji:"🍪"},
  {id:53,name:"Namkeen",category:"Snacks",price:45,unit:"200 g",emoji:"🥨"},
  {id:54,name:"Popcorn",category:"Snacks",price:40,unit:"1 pack",emoji:"🍿"},
  {id:55,name:"Peanuts",category:"Snacks",price:60,unit:"500 g",emoji:"🥜"},
  {id:56,name:"Bread",category:"Snacks",price:40,unit:"1 pack",emoji:"🍞"},

  // Beverages
  {id:57,name:"Tea Powder",category:"Beverages",price:120,unit:"250 g",emoji:"🍵"},
  {id:58,name:"Coffee Powder",category:"Beverages",price:140,unit:"200 g",emoji:"☕"},
  {id:59,name:"Orange Juice",category:"Beverages",price:80,unit:"1 litre",emoji:"🧃"},
  {id:60,name:"Mineral Water",category:"Beverages",price:20,unit:"1 litre",emoji:"💧"},
  {id:61,name:"Coca-Cola",category:"Beverages",price:40,unit:"750 ml",emoji:"🥤"},
  {id:62,name:"Mango Drink",category:"Beverages",price:20,unit:"1 pack",emoji:"🧃"},

  // Eggs and meat
  {id:63,name:"Farm Eggs",category:"Eggs",price:75,unit:"6 pieces",emoji:"🥚"},
  {id:64,name:"Eggs Family Pack",category:"Eggs",price:145,unit:"12 pieces",emoji:"🥚"},

  // Cleaning
  {id:65,name:"Dishwash Liquid",category:"Home Care",price:85,unit:"500 ml",emoji:"🧴"},
  {id:66,name:"Laundry Detergent",category:"Home Care",price:110,unit:"1 kg",emoji:"🫧"},
  {id:67,name:"Bathing Soap",category:"Home Care",price:35,unit:"1 piece",emoji:"🧼"},
  {id:68,name:"Toothpaste",category:"Home Care",price:65,unit:"1 pack",emoji:"🪥"},
  {id:69,name:"Shampoo",category:"Home Care",price:120,unit:"180 ml",emoji:"🧴"},
  {id:70,name:"Floor Cleaner",category:"Home Care",price:95,unit:"1 litre",emoji:"🧹"},
  {id:71,name:"Toilet Cleaner",category:"Home Care",price:90,unit:"500 ml",emoji:"🧴"},
  {id:72,name:"Tissue Paper",category:"Home Care",price:45,unit:"1 pack",emoji:"🧻"},

  // Frozen and ready to cook
  {id:73,name:"Frozen Green Peas",category:"Frozen & Ready Food",price:80,unit:"500 g",emoji:"🫛"},
  {id:74,name:"French Fries",category:"Frozen & Ready Food",price:120,unit:"500 g",emoji:"🍟"},
  {id:75,name:"Instant Noodles",category:"Frozen & Ready Food",price:15,unit:"1 pack",emoji:"🍜"},
  {id:76,name:"Pasta",category:"Frozen & Ready Food",price:65,unit:"500 g",emoji:"🍝"},
  {id:77,name:"Idli Mix",category:"Frozen & Ready Food",price:70,unit:"500 g",emoji:"🥣"},

  // Sweets
  {id:78,name:"Chocolate",category:"Sweets",price:40,unit:"1 pack",emoji:"🍫"},
  {id:79,name:"Laddu",category:"Sweets",price:100,unit:"250 g",emoji:"🍡"},
  {id:80,name:"Ice Cream",category:"Sweets",price:80,unit:"1 tub",emoji:"🍨"}
];

const categoryIcons = {
  "All":"🛍️",
  "Fruits":"🍎",
  "Vegetables":"🥕",
  "Rice & Grains":"🌾",
  "Pulses":"🫘",
  "Dairy":"🥛",
  "Oil & Masala":"🫙",
  "Snacks":"🍪",
  "Beverages":"🥤",
  "Eggs":"🥚",
  "Home Care":"🧼",
  "Frozen & Ready Food":"🍜",
  "Sweets":"🍫"
};

let cart = JSON.parse(localStorage.getItem("gramabasket_cart") || "{}");
let orders = JSON.parse(localStorage.getItem("gramabasket_orders") || "[]");
let customer = JSON.parse(localStorage.getItem("gramabasket_customer") || "{}");
let deliveryLocation = localStorage.getItem("gramabasket_location") || "";
let selectedCategory = "All";

function saveCart() {
  localStorage.setItem("gramabasket_cart", JSON.stringify(cart));
  updateCartCount();
}

function money(amount) {
  return "₹" + Number(amount).toFixed(2).replace(".00", "");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function showPage(pageId, button) {
  document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");

  document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
  if (button) button.classList.add("active");

  if (pageId === "cartPage") renderCart();
  if (pageId === "orderPage") renderOrders();
  if (pageId === "accountPage") loadAccount();

  window.scrollTo({top: 0, behavior: "smooth"});
}

function renderCategories() {
  const container = document.getElementById("categoryList");
  container.innerHTML = Object.keys(categoryIcons).map(category => `
    <button class="category ${selectedCategory === category ? "selected" : ""}"
      onclick="selectCategory('${category.replace(/'/g, "\\'")}')">
      <span class="emoji">${categoryIcons[category]}</span>
      <span>${category}</span>
    </button>
  `).join("");
}

function selectCategory(category) {
  selectedCategory = category;
  renderCategories();
  renderProducts();
  document.getElementById("productHeading").textContent =
    category === "All" ? "Popular products" : category;
}

function clearCategory() {
  selectCategory("All");
}

function renderProducts() {
  const search = document.getElementById("searchInput").value.toLowerCase().trim();

  const filtered = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  const grid = document.getElementById("productGrid");

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <div class="empty-icon">🔎</div>
      <h3>No products found</h3>
      <p>Try another product name or category.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">${product.emoji}</div>
      <p class="product-category">${product.category}</p>
      <h3>${product.name}</h3>
      <p class="product-unit">${product.unit}</p>
      <div class="product-bottom">
        <span class="product-price">${money(product.price)}</span>
        <button class="add-button" onclick="addToCart(${product.id})">
          ${cart[product.id] ? "Add +" : "+ Add"}
        </button>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderProducts();
  showToast("Added to your cart 🛒");
}

function updateCartCount() {
  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  document.getElementById("cartCount").textContent = count;
}

function changeQuantity(id, change) {
  cart[id] = (cart[id] || 0) + change;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
  renderCart();
  renderProducts();
}

function getCartItems() {
  return Object.entries(cart).map(([id, quantity]) => {
    const product = products.find(item => item.id === Number(id));
    return product ? {...product, quantity} : null;
  }).filter(Boolean);
}

function getSubtotal() {
  return getCartItems().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderCart() {
  const container = document.getElementById("cartContent");
  const items = getCartItems();

  if (!items.length) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Fresh groceries are waiting for you.</p>
        <button class="primary-button" onclick="goHome()">Start shopping</button>
      </div>`;
    return;
  }

  const subtotal = getSubtotal();
  const delivery = subtotal >= 499 ? 0 : 25;
  const total = subtotal + delivery;

  container.innerHTML = `
    <div class="cart-list">
      ${items.map(item => `
        <div class="cart-item">
          <div class="cart-emoji">${item.emoji}</div>
          <div class="cart-info">
            <h3>${item.name}</h3>
            <p>${item.unit}</p>
            <strong>${money(item.price * item.quantity)}</strong>
          </div>
          <div class="quantity">
            <button onclick="changeQuantity(${item.id},-1)">−</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${item.id},1)">+</button>
          </div>
        </div>
      `).join("")}
    </div>

    <div class="bill-card">
      <h3>Bill details</h3>
      <div class="bill-row"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>
      <div class="bill-row"><span>Delivery fee</span><strong>${delivery === 0 ? "FREE" : money(delivery)}</strong></div>
      ${delivery > 0 ? `<div class="bill-row"><span>Free delivery above ₹499</span><span>🎁</span></div>` : ""}
      <div class="bill-row bill-total"><span>Total amount</span><strong>${money(total)}</strong></div>
      <button class="primary-button full-button" onclick="openCheckout()">Proceed to checkout →</button>
    </div>
  `;
}

function goHome() {
  showPage("homePage", document.querySelectorAll(".nav-item")[0]);
}

function openCheckout() {
  if (!getCartItems().length) {
    showToast("Your cart is empty");
    return;
  }

  document.getElementById("checkoutName").value = customer.name || "";
  document.getElementById("checkoutPhone").value = customer.phone || "";
  document.getElementById("checkoutAddress").value = customer.address || deliveryLocation || "";

  const subtotal = getSubtotal();
  const delivery = subtotal >= 499 ? 0 : 25;

  document.getElementById("checkoutSummary").innerHTML = `
    <div class="bill-row"><span>Items total</span><strong>${money(subtotal)}</strong></div>
    <div class="bill-row"><span>Delivery</span><strong>${delivery ? money(delivery) : "FREE"}</strong></div>
    <div class="bill-row bill-total"><span>Payable amount</span><strong>${money(subtotal + delivery)}</strong></div>
  `;

  document.getElementById("checkoutModal").classList.add("show");
}

function closeCheckout() {
  document.getElementById("checkoutModal").classList.remove("show");
}

function placeOrder() {
  const name = document.getElementById("checkoutName").value.trim();
  const phone = document.getElementById("checkoutPhone").value.trim();
  const address = document.getElementById("checkoutAddress").value.trim();
  const payment = document.getElementById("paymentMethod").value;

  if (!name || !/^[0-9]{10}$/.test(phone) || !address) {
    showToast("Enter your name, valid 10-digit mobile and full address");
    return;
  }

  const items = getCartItems();
  if (!items.length) {
    showToast("Your cart is empty");
    closeCheckout();
    return;
  }

  const subtotal = getSubtotal();
  const delivery = subtotal >= 499 ? 0 : 25;

  const order = {
    id: "GB" + Date.now().toString().slice(-8),
    date: new Date().toLocaleString("en-IN"),
    name,
    phone,
    address,
    payment,
    items,
    subtotal,
    delivery,
    total: subtotal + delivery,
    status: "Order placed"
  };

  orders.unshift(order);
  localStorage.setItem("gramabasket_orders", JSON.stringify(orders));

  customer = {name, phone, address};
  localStorage.setItem("gramabasket_customer", JSON.stringify(customer));
  localStorage.setItem("gramabasket_location", address);

  cart = {};
  saveCart();

  closeCheckout();
  renderCart();
  renderOrders();
  loadAccount();
  updateLocationText();

  showPage("orderPage", document.querySelectorAll(".nav-item")[2]);
  showToast("Your order has been placed successfully! 🎉");
}

function renderOrders() {
  const container = document.getElementById("ordersContent");

  if (!orders.length) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📦</div>
        <h3>No orders yet</h3>
        <p>Your placed orders will appear here.</p>
        <button class="primary-button" onclick="goHome()">Explore groceries</button>
      </div>`;
    return;
  }

  container.innerHTML = orders.map(order => `
    <div class="order-card">
      <div class="order-top">
        <span>Order #${order.id}</span>
        <span class="order-status">${order.status}</span>
      </div>
      <p>${order.date}</p>
      <p>${order.items.map(item => `${item.name} × ${item.quantity}`).join(", ")}</p>
      <p>Delivery address: ${order.address}</p>
      <div class="bill-row bill-total">
        <span>Total paid / payable</span>
        <strong>${money(order.total)}</strong>
      </div>
      <p>Payment: ${order.payment}</p>
    </div>
  `).join("");
}

function saveAccount() {
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();

  if (!name || !/^[0-9]{10}$/.test(phone) || !address) {
    showToast("Please enter your name, valid mobile and address");
    return;
  }

  customer = {name, phone, address};
  localStorage.setItem("gramabasket_customer", JSON.stringify(customer));
  localStorage.setItem("gramabasket_location", address);

  loadAccount();
  updateLocationText();
  showToast("Your details have been saved!");
}

function loadAccount() {
  document.getElementById("customerName").value = customer.name || "";
  document.getElementById("customerPhone").value = customer.phone || "";
  document.getElementById("customerAddress").value = customer.address || "";
  document.getElementById("accountName").textContent = customer.name || "Guest Customer";
  document.getElementById("accountPhone").textContent = customer.phone || "Add your details below";
}

function showAddress() {
  document.getElementById("locationInput").value = deliveryLocation;
  document.getElementById("addressModal").classList.add("show");
}

function closeAddress() {
  document.getElementById("addressModal").classList.remove("show");
}

function saveLocation() {
  const address = document.getElementById("locationInput").value.trim();

  if (!address) {
    showToast("Please enter your delivery address");
    return;
  }

  deliveryLocation = address;
  localStorage.setItem("gramabasket_location", address);
  updateLocationText();
  closeAddress();
  showToast("Delivery location saved");
}

function updateLocationText() {
  const text = deliveryLocation || customer.address || "";
  document.getElementById("locationText").textContent =
    text ? (text.length > 20 ? text.substring(0, 20) + "..." : text) : "Select location";
}

function initApp() {
  renderCategories();
  renderProducts();
  updateCartCount();
  loadAccount();
  renderOrders();
  updateLocationText();
}

initApp();
