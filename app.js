
const categories = [
  "All", "Vegetables", "Fruits", "Rice & Atta", "Dal & Pulses",
  "Oil & Ghee", "Spices", "Dairy", "Biscuits", "Chips & Snacks",
  "Chocolates", "Beverages", "Bakery", "Breakfast",
  "Dry Fruits", "Personal Care", "Household", "Pooja Items"
];

// Format: name, category, price, unit, emoji
const rawProducts = [
  ["Tomato","Vegetables",30,"1 kg","🍅"],
  ["Potato","Vegetables",35,"1 kg","🥔"],
  ["Onion","Vegetables",40,"1 kg","🧅"],
  ["Carrot","Vegetables",50,"1 kg","🥕"],
  ["Beans","Vegetables",55,"500 g","🥬"],
  ["Cabbage","Vegetables",35,"1 piece","🥬"],
  ["Cauliflower","Vegetables",45,"1 piece","🥦"],
  ["Brinjal","Vegetables",40,"500 g","🍆"],
  ["Green Chilli","Vegetables",15,"100 g","🌶️"],
  ["Cucumber","Vegetables",30,"500 g","🥒"],
  ["Ginger","Vegetables",25,"100 g","🫚"],
  ["Garlic","Vegetables",35,"100 g","🧄"],
  ["Lemon","Vegetables",10,"2 pieces","🍋"],
  ["Coriander Leaves","Vegetables",10,"1 bunch","🌿"],
  ["Spinach","Vegetables",20,"1 bunch","🥬"],

  ["Apple","Fruits",160,"1 kg","🍎"],
  ["Banana","Fruits",60,"1 dozen","🍌"],
  ["Orange","Fruits",100,"1 kg","🍊"],
  ["Mango","Fruits",120,"1 kg","🥭"],
  ["Papaya","Fruits",50,"1 piece","🍈"],
  ["Watermelon","Fruits",40,"1 kg","🍉"],
  ["Grapes","Fruits",90,"500 g","🍇"],
  ["Pomegranate","Fruits",150,"1 kg","🍎"],
  ["Guava","Fruits",70,"1 kg","🍐"],
  ["Pineapple","Fruits",60,"1 piece","🍍"],

  ["Sona Masoori Rice","Rice & Atta",65,"1 kg","🍚"],
  ["Basmati Rice","Rice & Atta",120,"1 kg","🍚"],
  ["Kolam Rice","Rice & Atta",75,"1 kg","🍚"],
  ["Wheat Flour","Rice & Atta",45,"1 kg","🌾"],
  ["Maida","Rice & Atta",40,"1 kg","🌾"],
  ["Ragi Flour","Rice & Atta",55,"1 kg","🌾"],
  ["Rice Flour","Rice & Atta",45,"1 kg","🌾"],
  ["Besan","Rice & Atta",80,"1 kg","🌾"],
  ["Suji / Rava","Rice & Atta",45,"500 g","🌾"],
  ["Poha","Rice & Atta",50,"500 g","🌾"],
  ["Sabudana","Rice & Atta",60,"500 g","⚪"],

  ["Toor Dal","Dal & Pulses",150,"1 kg","🫘"],
  ["Moong Dal","Dal & Pulses",130,"1 kg","🫘"],
  ["Chana Dal","Dal & Pulses",95,"1 kg","🫘"],
  ["Urad Dal","Dal & Pulses",140,"1 kg","🫘"],
  ["Masoor Dal","Dal & Pulses",110,"1 kg","🫘"],
  ["Kabuli Chana","Dal & Pulses",120,"1 kg","🫘"],
  ["Rajma","Dal & Pulses",140,"1 kg","🫘"],
  ["Green Peas","Dal & Pulses",110,"1 kg","🫛"],
  ["Groundnut","Dal & Pulses",130,"1 kg","🥜"],
  ["Black Chana","Dal & Pulses",90,"1 kg","🫘"],

  ["Sunflower Oil","Oil & Ghee",160,"1 litre","🫗"],
  ["Groundnut Oil","Oil & Ghee",190,"1 litre","🫗"],
  ["Coconut Oil","Oil & Ghee",180,"500 ml","🥥"],
  ["Mustard Oil","Oil & Ghee",170,"1 litre","🫗"],
  ["Desi Ghee","Oil & Ghee",300,"500 ml","🧈"],
  ["Vanaspati","Oil & Ghee",130,"500 g","🧈"],

  ["Turmeric Powder","Spices",35,"100 g","🟡"],
  ["Red Chilli Powder","Spices",45,"100 g","🌶️"],
  ["Coriander Powder","Spices",40,"100 g","🌿"],
  ["Cumin Seeds","Spices",50,"100 g","🌱"],
  ["Mustard Seeds","Spices",25,"100 g","🌱"],
  ["Garam Masala","Spices",60,"100 g","🧂"],
  ["Black Pepper","Spices",75,"100 g","⚫"],
  ["Sambar Powder","Spices",55,"100 g","🍲"],
  ["Kitchen Salt","Spices",25,"1 kg","🧂"],
  ["Sugar","Spices",48,"1 kg","🍬"],
  ["Jaggery","Spices",65,"1 kg","🟤"],
  ["Tamarind","Spices",50,"250 g","🟤"],

  ["Milk","Dairy",30,"500 ml","🥛"],
  ["Curd","Dairy",35,"500 g","🥣"],
  ["Butter","Dairy",60,"100 g","🧈"],
  ["Paneer","Dairy",100,"200 g","🧀"],
  ["Cheese Slices","Dairy",120,"10 slices","🧀"],
  ["Buttermilk","Dairy",15,"200 ml","🥛"],
  ["Eggs","Dairy",75,"6 pieces","🥚"],

  ["Marie Biscuits","Biscuits",30,"1 pack","🍪"],
  ["Glucose Biscuits","Biscuits",10,"1 pack","🍪"],
  ["Cream Biscuits","Biscuits",30,"1 pack","🍪"],
  ["Good Day Biscuits","Biscuits",30,"1 pack","🍪"],
  ["Parle-G","Biscuits",10,"1 pack","🍪"],
  ["Digestive Biscuits","Biscuits",40,"1 pack","🍪"],
  ["Salt Biscuits","Biscuits",20,"1 pack","🍘"],
  ["Cookies","Biscuits",50,"1 pack","🍪"],

  ["Potato Chips","Chips & Snacks",20,"1 pack","🍟"],
  ["Banana Chips","Chips & Snacks",40,"1 pack","🍌"],
  ["Mixture","Chips & Snacks",40,"200 g","🥜"],
  ["Sev","Chips & Snacks",35,"200 g","🥨"],
  ["Chakli","Chips & Snacks",50,"200 g","🥨"],
  ["Murukku","Chips & Snacks",50,"200 g","🥨"],
  ["Popcorn","Chips & Snacks",30,"1 pack","🍿"],
  ["Namkeen","Chips & Snacks",35,"1 pack","🥜"],
  ["Roasted Peanuts","Chips & Snacks",40,"200 g","🥜"],
  ["Papad","Chips & Snacks",50,"1 pack","🫓"],

  ["Milk Chocolate","Chocolates",20,"1 piece","🍫"],
  ["Dark Chocolate","Chocolates",80,"1 piece","🍫"],
  ["Chocolate Wafer","Chocolates",20,"1 pack","🍫"],
  ["Toffee","Chocolates",2,"1 piece","🍬"],
  ["Candy","Chocolates",1,"1 piece","🍭"],

  ["Tea Powder","Beverages",120,"250 g","🍵"],
  ["Coffee Powder","Beverages",100,"100 g","☕"],
  ["Soft Drink","Beverages",40,"750 ml","🥤"],
  ["Fruit Juice","Beverages",30,"200 ml","🧃"],
  ["Packaged Water","Beverages",20,"1 litre","💧"],
  ["Lassi","Beverages",25,"200 ml","🥛"],
  ["Energy Drink","Beverages",50,"1 can","🥤"],
  ["Glucose Drink","Beverages",100,"500 g","🥤"],

  ["Bread","Bakery",40,"1 loaf","🍞"],
  ["Rusk","Bakery",40,"1 pack","🍞"],
  ["Pav","Bakery",30,"1 pack","🥖"],
  ["Cake","Bakery",50,"1 pack","🍰"],

  ["Cornflakes","Breakfast",150,"500 g","🥣"],
  ["Oats","Breakfast",120,"500 g","🥣"],
  ["Jam","Breakfast",90,"500 g","🍓"],
  ["Honey","Breakfast",150,"250 g","🍯"],
  ["Peanut Butter","Breakfast",180,"340 g","🥜"],

  ["Almonds","Dry Fruits",180,"250 g","🌰"],
  ["Cashews","Dry Fruits",220,"250 g","🥜"],
  ["Raisins","Dry Fruits",100,"250 g","🍇"],
  ["Dates","Dry Fruits",120,"250 g","🌴"],

  ["Bath Soap","Personal Care",40,"1 piece","🧼"],
  ["Shampoo","Personal Care",120,"180 ml","🧴"],
  ["Toothpaste","Personal Care",60,"1 tube","🪥"],
  ["Toothbrush","Personal Care",25,"1 piece","🪥"],
  ["Hair Oil","Personal Care",80,"100 ml","🧴"],
  ["Face Wash","Personal Care",100,"1 tube","🧴"],
  ["Sanitary Pads","Personal Care",90,"1 pack","🩷"],
  ["Handwash","Personal Care",75,"250 ml","🧴"],

  ["Washing Powder","Household",100,"1 kg","🧺"],
  ["Dishwash Bar","Household",20,"1 piece","🧽"],
  ["Dishwash Liquid","Household",90,"500 ml","🧴"],
  ["Floor Cleaner","Household",100,"1 litre","🧹"],
  ["Toilet Cleaner","Household",95,"500 ml","🧴"],
  ["Garbage Bags","Household",60,"1 pack","🗑️"],
  ["Scrub Pad","Household",20,"1 piece","🧽"],
  ["Mosquito Repellent","Household",110,"1 pack","🦟"],
  ["Matchbox","Household",2,"1 piece","🔥"],
  ["Candles","Household",30,"1 pack","🕯️"],

  ["Agarbatti","Pooja Items",30,"1 pack","🪔"],
  ["Camphor","Pooja Items",40,"1 pack","🪔"],
  ["Cotton Wicks","Pooja Items",25,"1 pack","🪔"],
  ["Pooja Oil","Pooja Items",70,"500 ml","🪔"]
];

const products = rawProducts.map((p, i) => ({
  id: i + 1,
  name: p[0],
  category: p[1],
  price: p[2],
  unit: p[3],
  emoji: p[4]
}));

let selectedCategory = "All";
let cart = JSON.parse(localStorage.getItem("gramabasket_cart") || "[]");
let orders = JSON.parse(localStorage.getItem("gramabasket_orders") || "[]");
let customer = JSON.parse(localStorage.getItem("gramabasket_customer") || "{}");

function saveData() {
  localStorage.setItem("gramabasket_cart", JSON.stringify(cart));
  localStorage.setItem("gramabasket_orders", JSON.stringify(orders));
  localStorage.setItem("gramabasket_customer", JSON.stringify(customer));
}

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");

  document.querySelectorAll(".bottom-nav button").forEach(b => b.classList.remove("selected"));

  const nav = {
    homePage: "navHome",
    cartPage: "navCart",
    accountPage: "navAccount",
    trackingPage: "navTrack",
    adminPage: "navAdmin"
  };

  document.getElementById(nav[pageId]).classList.add("selected");

  if (pageId === "cartPage") renderCart();
  if (pageId === "accountPage") renderAccount();
  if (pageId === "trackingPage") renderTracking();
  if (pageId === "adminPage") renderAdmin();

  window.scrollTo(0, 0);
}

function renderCategories() {
  document.getElementById("categoryList").innerHTML = categories.map(c => `
    <button class="category ${selectedCategory === c ? "active" : ""}"
      onclick="selectCategory('${c}')">${c}</button>
  `).join("");
}

function selectCategory(category) {
  selectedCategory = category;
  renderCategories();
  renderProducts();
}

function renderProducts() {
  const search = document.getElementById("searchInput").value.toLowerCase();

  const filtered = products.filter(p => {
    const categoryMatch = selectedCategory === "All" || p.category === selectedCategory;
    const searchMatch = p.name.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search);
    return categoryMatch && searchMatch;
  });

  document.getElementById("productHeading").textContent =
    search ? "Search results" : selectedCategory === "All" ? "All grocery items" : selectedCategory;

  document.getElementById("productCount").textContent = `${filtered.length} items`;

  document.getElementById("productList").innerHTML = filtered.length
    ? filtered.map(p => `
      <article class="product">
        <div class="product-emoji">${p.emoji}</div>
        <h3>${p.name}</h3>
        <div class="unit">${p.unit}</div>
        <div class="price">₹${p.price}</div>
        <button class="add-btn" onclick="addToCart(${p.id})">＋ Add to Cart</button>
      </article>
    `).join("")
    : `<div class="empty">No matching products found.</div>`;
}

function addToCart(id) {
  const item = cart.find(x => x.id === id);
  if (item) item.qty++;
  else cart.push({ id, qty: 1 });

  saveData();
  updateCartBadge();
  toast("Product added to cart!");
}

function changeQty(id, amount) {
  const item = cart.find(x => x.id === id);
  if (!item) return;

  item.qty += amount;
  if (item.qty <= 0) cart = cart.filter(x => x.id !== id);

  saveData();
  renderCart();
  updateCartBadge();
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const p = products.find(x => x.id === item.id);
    return total + (p ? p.price * item.qty : 0);
  }, 0);
}

function renderCart() {
  const container = document.getElementById("cartItems");

  if (!cart.length) {
    container.innerHTML = `<div class="empty">🛒 Your cart is empty.<br>Start shopping for groceries!</div>`;
    document.getElementById("cartSummary").innerHTML = "Total: ₹0";
    return;
  }

  container.innerHTML = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    return `
      <div class="cart-row">
        <div>
          <h3>${p.emoji} ${p.name}</h3>
          <small>₹${p.price} × ${item.qty} (${p.unit})</small>
          <br><strong>₹${p.price * item.qty}</strong>
        </div>
        <div class="qty-controls">
          <button onclick="changeQty(${p.id},-1)">−</button>
          <b>${item.qty}</b>
          <button onclick="changeQty(${p.id},1)">+</button>
        </div>
      </div>
    `;
  }).join("");

  const total = getCartTotal();
  document.getElementById("cartSummary").innerHTML = `
    Items total: ₹${total}<br>
    Delivery charge: <strong>FREE (demo)</strong><br>
    <strong>Grand total: ₹${total}</strong>
  `;
}

function updateCartBadge() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartBadge").textContent = count;
}

function saveAccount() {
  customer.name = document.getElementById("customerName").value.trim();
  customer.phone = document.getElementById("customerPhone").value.trim();
  customer.address = document.getElementById("customerAddress").value.trim();

  if (!customer.name || !customer.phone || !customer.address) {
    toast("Please fill in all customer details.");
    return;
  }

  if (!/^[0-9]{10}$/.test(customer.phone)) {
    toast("Enter a valid 10-digit mobile number.");
    return;
  }

  saveData();
  toast("Customer details saved!");
}

function renderAccount() {
  document.getElementById("customerName").value = customer.name || "";
  document.getElementById("customerPhone").value = customer.phone || "";
  document.getElementById("customerAddress").value = customer.address || "";

  const latest = orders[0];
  document.getElementById("latestOrder").innerHTML = latest
    ? `Order #${latest.id}<br>Status: <strong>${latest.status}</strong><br>Total: ₹${latest.total}`
    : "No orders placed yet.";
}

function checkout() {
  if (!cart.length) {
    toast("Your cart is empty!");
    return;
  }

  if (!customer.name || !customer.phone || !customer.address) {
    toast("Please enter your details in the Account section first.");
    showPage("accountPage");
    return;
  }

  const total = getCartTotal();
  const order = {
    id: "GB" + Date.now().toString().slice(-8),
    customer: { ...customer },
    items: cart.map(item => {
      const p = products.find(x => x.id === item.id);
      return { name: p.name, qty: item.qty, price: p.price };
    }),
    total,
    status: "Order Placed",
    date: new Date().toLocaleString()
  };

  orders.unshift(order);
  cart = [];
  saveData();
  updateCartBadge();

  alert("Your demo order has been placed!\nOrder ID: " + order.id);
  showPage("trackingPage");
}

function renderTracking() {
  const box = document.getElementById("trackingDetails");
  const order = orders[0];

  if (!order) {
    box.innerHTML = "You have no orders yet.";
    return;
  }

  const steps = ["Order Placed", "Accepted", "Packed", "Out for Delivery", "Delivered"];
  const current = steps.indexOf(order.status);

  box.innerHTML = `
    <h3>Order #${order.id}</h3>
    <p>Placed: ${order.date}</p>
    <p>Total: <strong>₹${order.total}</strong></p>
    <h3>${order.status}</h3>
    ${steps.map((s, i) => `
      <p>${i <= current ? "✅" : "◯"} ${s}</p>
    `).join("")}
    <hr>
    <strong>Delivery address:</strong><br>
    ${order.customer.address}
  `;
}

function renderAdmin() {
  const box = document.getElementById("adminOrders");

  if (!orders.length) {
    box.innerHTML = `<div class="empty">No demo orders received yet.</div>`;
    return;
  }

  box.innerHTML = orders.map(order => `
    <div class="order-card">
      <h3>Order #${order.id}</h3>
      <p><b>Customer:</b> ${order.customer.name}</p>
      <p><b>Phone:</b> ${order.customer.phone}</p>
      <p><b>Address:</b> ${order.customer.address}</p>
      <p><b>Amount:</b> ₹${order.total}</p>
      <p><b>Items:</b> ${order.items.map(i => `${i.name} × ${i.qty}`).join(", ")}</p>
      <p><b>Status:</b> ${order.status}</p>
      <select id="status-${order.id}">
        ${["Order Placed", "Accepted", "Packed", "Out for Delivery", "Delivered", "Cancelled"]
          .map(s => `<option ${s === order.status ? "selected" : ""}>${s}</option>`).join("")}
      </select>
      <button class="primary-btn full" onclick="updateOrder('${order.id}')">Update Order</button>
    </div>
  `).join("");
}

function updateOrder(id) {
  const order = orders.find(o => o.id === id);
  if (!order) return;

  order.status = document.getElementById("status-" + id).value;
  saveData();
  renderAdmin();
  toast("Order status updated!");
}

function changeLocation() {
  const location = prompt("Enter your delivery area or village:");
  if (location && location.trim()) {
    document.getElementById("locationText").textContent = location.trim();
    localStorage.setItem("gramabasket_location", location.trim());
  }
}

function toast(message) {
  const box = document.getElementById("toast");
  box.textContent = message;
  box.style.display = "block";
  setTimeout(() => box.style.display = "none", 2200);
}

function startApp() {
  const savedLocation = localStorage.getItem("gramabasket_location");
  if (savedLocation) {
    document.getElementById("locationText").textContent = savedLocation;
  }

  renderCategories();
  renderProducts();
  updateCartBadge();
}

startApp();
