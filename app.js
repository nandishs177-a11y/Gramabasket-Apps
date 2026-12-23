// GRAMABASKET - GROCERY SHOPPING APP
// Sample product prices are for a college project demo.

const products = [
  // VEGETABLES
  {id:1,name:"Tomatoes",category:"Vegetables",price:30,unit:"500 g",emoji:"🍅"},
  {id:2,name:"Potatoes",category:"Vegetables",price:28,unit:"1 kg",emoji:"🥔"},
  {id:3,name:"Onions",category:"Vegetables",price:35,unit:"1 kg",emoji:"🧅"},
  {id:4,name:"Carrots",category:"Vegetables",price:40,unit:"500 g",emoji:"🥕"},
  {id:5,name:"Spinach",category:"Vegetables",price:25,unit:"1 bunch",emoji:"🥬"},
  {id:6,name:"Cauliflower",category:"Vegetables",price:45,unit:"1 piece",emoji:"🥦"},
  {id:7,name:"Cabbage",category:"Vegetables",price:35,unit:"1 piece",emoji:"🥬"},
  {id:8,name:"Green Chillies",category:"Vegetables",price:15,unit:"100 g",emoji:"🌶️"},
  {id:9,name:"Coriander Leaves",category:"Vegetables",price:10,unit:"1 bunch",emoji:"🌿"},
  {id:10,name:"Cucumber",category:"Vegetables",price:30,unit:"500 g",emoji:"🥒"},
  {id:11,name:"Brinjal",category:"Vegetables",price:35,unit:"500 g",emoji:"🍆"},
  {id:12,name:"Lady Finger",category:"Vegetables",price:40,unit:"500 g",emoji:"🥬"},
  {id:13,name:"Bottle Gourd",category:"Vegetables",price:35,unit:"1 piece",emoji:"🥒"},
  {id:14,name:"Drumstick",category:"Vegetables",price:30,unit:"250 g",emoji:"🌱"},
  {id:15,name:"Lemon",category:"Vegetables",price:20,unit:"4 pieces",emoji:"🍋"},
  {id:16,name:"Ginger",category:"Vegetables",price:25,unit:"100 g",emoji:"🫚"},
  {id:17,name:"Garlic",category:"Vegetables",price:35,unit:"250 g",emoji:"🧄"},
  {id:18,name:"Coconut",category:"Vegetables",price:35,unit:"1 piece",emoji:"🥥"},

  // FRUITS
  {id:19,name:"Apples",category:"Fruits",price:120,unit:"1 kg",emoji:"🍎"},
  {id:20,name:"Bananas",category:"Fruits",price:50,unit:"1 dozen",emoji:"🍌"},
  {id:21,name:"Mangoes",category:"Fruits",price:90,unit:"500 g",emoji:"🥭"},
  {id:22,name:"Oranges",category:"Fruits",price:80,unit:"1 kg",emoji:"🍊"},
  {id:23,name:"Grapes",category:"Fruits",price:75,unit:"500 g",emoji:"🍇"},
  {id:24,name:"Watermelon",category:"Fruits",price:55,unit:"1 piece",emoji:"🍉"},
  {id:25,name:"Papaya",category:"Fruits",price:50,unit:"1 piece",emoji:"🍈"},
  {id:26,name:"Pomegranate",category:"Fruits",price:110,unit:"1 kg",emoji:"🍎"},
  {id:27,name:"Guava",category:"Fruits",price:60,unit:"500 g",emoji:"🍐"},
  {id:28,name:"Pineapple",category:"Fruits",price:65,unit:"1 piece",emoji:"🍍"},

  // DAIRY & EGGS
  {id:29,name:"Milk",category:"Dairy & Eggs",price:30,unit:"500 ml",emoji:"🥛"},
  {id:30,name:"Curd",category:"Dairy & Eggs",price:35,unit:"500 g",emoji:"🥣"},
  {id:31,name:"Paneer",category:"Dairy & Eggs",price:95,unit:"200 g",emoji:"🧀"},
  {id:32,name:"Butter",category:"Dairy & Eggs",price:58,unit:"100 g",emoji:"🧈"},
  {id:33,name:"Cheese Slices",category:"Dairy & Eggs",price:120,unit:"10 slices",emoji:"🧀"},
  {id:34,name:"Eggs",category:"Dairy & Eggs",price:75,unit:"6 pieces",emoji:"🥚"},
  {id:35,name:"Buttermilk",category:"Dairy & Eggs",price:15,unit:"200 ml",emoji:"🥛"},
  {id:36,name:"Ghee",category:"Dairy & Eggs",price:160,unit:"200 ml",emoji:"🧈"},

  // RICE, FLOUR & GRAINS
  {id:37,name:"Regular Rice",category:"Rice & Grains",price:70,unit:"1 kg",emoji:"🍚"},
  {id:38,name:"Sona Masoori Rice",category:"Rice & Grains",price:75,unit:"1 kg",emoji:"🍚"},
  {id:39,name:"Basmati Rice",category:"Rice & Grains",price:145,unit:"1 kg",emoji:"🍚"},
  {id:40,name:"Wheat Flour (Atta)",category:"Rice & Grains",price:48,unit:"1 kg",emoji:"🌾"},
  {id:41,name:"Maida",category:"Rice & Grains",price:42,unit:"1 kg",emoji:"🌾"},
  {id:42,name:"Rava / Sooji",category:"Rice & Grains",price:45,unit:"1 kg",emoji:"🌾"},
  {id:43,name:"Poha / Avalakki",category:"Rice & Grains",price:45,unit:"500 g",emoji:"🍚"},
  {id:44,name:"Besan",category:"Rice & Grains",price:65,unit:"500 g",emoji:"🌾"},
  {id:45,name:"Jowar Flour",category:"Rice & Grains",price:55,unit:"1 kg",emoji:"🌾"},
  {id:46,name:"Ragi Flour",category:"Rice & Grains",price:60,unit:"1 kg",emoji:"🌾"},
  {id:47,name:"Vermicelli",category:"Rice & Grains",price:35,unit:"200 g",emoji:"🍜"},

  // PULSES & DAL
  {id:48,name:"Toor Dal",category:"Pulses & Dal",price:110,unit:"1 kg",emoji:"🫘"},
  {id:49,name:"Moong Dal",category:"Pulses & Dal",price:115,unit:"1 kg",emoji:"🫘"},
  {id:50,name:"Chana Dal",category:"Pulses & Dal",price:85,unit:"1 kg",emoji:"🫘"},
  {id:51,name:"Urad Dal",category:"Pulses & Dal",price:105,unit:"1 kg",emoji:"🫘"},
  {id:52,name:"Masoor Dal",category:"Pulses & Dal",price:95,unit:"1 kg",emoji:"🫘"},
  {id:53,name:"Kabuli Chana",category:"Pulses & Dal",price:110,unit:"1 kg",emoji:"🫘"},
  {id:54,name:"Black Chana",category:"Pulses & Dal",price:85,unit:"1 kg",emoji:"🫘"},
  {id:55,name:"Rajma",category:"Pulses & Dal",price:130,unit:"1 kg",emoji:"🫘"},
  {id:56,name:"Green Peas",category:"Pulses & Dal",price:90,unit:"1 kg",emoji:"🫛"},

  // OIL & MASALA
  {id:57,name:"Sunflower Oil",category:"Oil & Masala",price:145,unit:"1 litre",emoji:"🫗"},
  {id:58,name:"Groundnut Oil",category:"Oil & Masala",price:185,unit:"1 litre",emoji:"🫗"},
  {id:59,name:"Coconut Oil",category:"Oil & Masala",price:95,unit:"500 ml",emoji:"🥥"},
  {id:60,name:"Mustard Oil",category:"Oil & Masala",price:155,unit:"1 litre",emoji:"🫗"},
  {id:61,name:"Turmeric Powder",category:"Oil & Masala",price:35,unit:"100 g",emoji:"🟡"},
  {id:62,name:"Red Chilli Powder",category:"Oil & Masala",price:45,unit:"100 g",emoji:"🌶️"},
  {id:63,name:"Coriander Powder",category:"Oil & Masala",price:35,unit:"100 g",emoji:"🌿"},
  {id:64,name:"Garam Masala",category:"Oil & Masala",price:55,unit:"100 g",emoji:"🧂"},
  {id:65,name:"Cumin Seeds",category:"Oil & Masala",price:45,unit:"100 g",emoji:"🌰"},
  {id:66,name:"Mustard Seeds",category:"Oil & Masala",price:25,unit:"100 g",emoji:"🌰"},
  {id:67,name:"Black Pepper",category:"Oil & Masala",price:65,unit:"50 g",emoji:"⚫"},
  {id:68,name:"Salt",category:"Oil & Masala",price:22,unit:"1 kg",emoji:"🧂"},

  // SNACKS & BISCUITS
  {id:69,name:"Parle-G Biscuits",category:"Snacks & Biscuits",price:10,unit:"1 pack",emoji:"🍪"},
  {id:70,name:"Good Day Biscuits",category:"Snacks & Biscuits",price:30,unit:"1 pack",emoji:"🍪"},
  {id:71,name:"Marie Biscuits",category:"Snacks & Biscuits",price:25,unit:"1 pack",emoji:"🍪"},
  {id:72,name:"Bourbon Biscuits",category:"Snacks & Biscuits",price:30,unit:"1 pack",emoji:"🍪"},
  {id:73,name:"Cream Biscuits",category:"Snacks & Biscuits",price:20,unit:"1 pack",emoji:"🍪"},
  {id:74,name:"Potato Chips",category:"Snacks & Biscuits",price:20,unit:"1 pack",emoji:"🍟"},
  {id:75,name:"Banana Chips",category:"Snacks & Biscuits",price:40,unit:"1 pack",emoji:"🍌"},
  {id:76,name:"Mixture",category:"Snacks & Biscuits",price:35,unit:"200 g",emoji:"🥨"},
  {id:77,name:"Chakli",category:"Snacks & Biscuits",price:45,unit:"200 g",emoji:"🥨"},
  {id:78,name:"Sev / Bhujia",category:"Snacks & Biscuits",price:35,unit:"200 g",emoji:"🥨"},
  {id:79,name:"Popcorn",category:"Snacks & Biscuits",price:30,unit:"1 pack",emoji:"🍿"},
  {id:80,name:"Peanuts",category:"Snacks & Biscuits",price:40,unit:"250 g",emoji:"🥜"},
  {id:81,name:"Instant Noodles",category:"Snacks & Biscuits",price:15,unit:"1 pack",emoji:"🍜"},
  {id:82,name:"Cup Noodles",category:"Snacks & Biscuits",price:50,unit:"1 cup",emoji:"🍜"},
  {id:83,name:"Chocolate Bar",category:"Snacks & Biscuits",price:20,unit:"1 piece",emoji:"🍫"},
  {id:84,name:"Lollipop",category:"Snacks & Biscuits",price:5,unit:"1 piece",emoji:"🍭"},

  // BEVERAGES
  {id:85,name:"Tea Powder",category:"Beverages",price:85,unit:"250 g",emoji:"🍵"},
  {id:86,name:"Coffee Powder",category:"Beverages",price:95,unit:"200 g",emoji:"☕"},
  {id:87,name:"Sugar",category:"Beverages",price:45,unit:"1 kg",emoji:"🍚"},
  {id:88,name:"Horlicks",category:"Beverages",price:125,unit:"200 g",emoji:"🥛"},
  {id:89,name:"Bournvita",category:"Beverages",price:120,unit:"200 g",emoji:"🥛"},
  {id:90,name:"Orange Juice",category:"Beverages",price:65,unit:"1 litre",emoji:"🧃"},
  {id:91,name:"Packaged Water",category:"Beverages",price:20,unit:"1 litre",emoji:"💧"},
  {id:92,name:"Soft Drink",category:"Beverages",price:40,unit:"750 ml",emoji:"🥤"},
  {id:93,name:"Lassi",category:"Beverages",price:25,unit:"200 ml",emoji:"🥛"},

  // BAKERY & BREAKFAST
  {id:94,name:"Bread",category:"Bakery & Breakfast",price:40,unit:"1 pack",emoji:"🍞"},
  {id:95,name:"Brown Bread",category:"Bakery & Breakfast",price:50,unit:"1 pack",emoji:"🍞"},
  {id:96,name:"Pav",category:"Bakery & Breakfast",price:30,unit:"1 pack",emoji:"🥯"},
  {id:97,name:"Rusk",category:"Bakery & Breakfast",price:35,unit:"1 pack",emoji:"🍞"},
  {id:98,name:"Corn Flakes",category:"Bakery & Breakfast",price:110,unit:"250 g",emoji:"🥣"},
  {id:99,name:"Oats",category:"Bakery & Breakfast",price:95,unit:"500 g",emoji:"🥣"},
  {id:100,name:"Jam",category:"Bakery & Breakfast",price:65,unit:"200 g",emoji:"🍓"},
  {id:101,name:"Honey",category:"Bakery & Breakfast",price:145,unit:"250 g",emoji:"🍯"},

  // DRY FRUITS & NUTS
  {id:102,name:"Almonds",category:"Dry Fruits & Nuts",price:180,unit:"250 g",emoji:"🌰"},
  {id:103,name:"Cashews",category:"Dry Fruits & Nuts",price:220,unit:"250 g",emoji:"🥜"},
  {id:104,name:"Raisins",category:"Dry Fruits & Nuts",price:95,unit:"250 g",emoji:"🍇"},
  {id:105,name:"Dates",category:"Dry Fruits & Nuts",price:130,unit:"250 g",emoji:"🌴"},
  {id:106,name:"Pistachios",category:"Dry Fruits & Nuts",price:260,unit:"250 g",emoji:"🥜"},

  // PERSONAL CARE
  {id:107,name:"Bath Soap",category:"Personal Care",price:35,unit:"1 bar",emoji:"🧼"},
  {id:108,name:"Shampoo Sachet",category:"Personal Care",price:2,unit:"1 sachet",emoji:"🧴"},
  {id:109,name:"Shampoo Bottle",category:"Personal Care",price:120,unit:"180 ml",emoji:"🧴"},
  {id:110,name:"Toothpaste",category:"Personal Care",price:55,unit:"100 g",emoji:"🪥"},
  {id:111,name:"Toothbrush",category:"Personal Care",price:25,unit:"1 piece",emoji:"🪥"},
  {id:112,name:"Hair Oil",category:"Personal Care",price:75,unit:"100 ml",emoji:"🧴"},
  {id:113,name:"Face Wash",category:"Personal Care",price:95,unit:"100 g",emoji:"🧴"},
  {id:114,name:"Sanitary Pads",category:"Personal Care",price:45,unit:"1 pack",emoji:"🧻"},

  // HOUSEHOLD
  {id:115,name:"Washing Powder",category:"Household",price:60,unit:"500 g",emoji:"🧺"},
  {id:116,name:"Dishwash Bar",category:"Household",price:15,unit:"1 bar",emoji:"🧽"},
  {id:117,name:"Dishwash Liquid",category:"Household",price:85,unit:"500 ml",emoji:"🧴"},
  {id:118,name:"Toilet Cleaner",category:"Household",price:95,unit:"500 ml",emoji:"🧴"},
  {id:119,name:"Floor Cleaner",category:"Household",price:110,unit:"1 litre",emoji:"🧹"},
  {id:120,name:"Garbage Bags",category:"Household",price:50,unit:"1 roll",emoji:"🗑️"},
  {id:121,name:"Matchbox",category:"Household",price:2,unit:"1 box",emoji:"🔥"},
  {id:122,name:"Candles",category:"Household",price:25,unit:"1 pack",emoji:"🕯️"},
  {id:123,name:"Paper Napkins",category:"Household",price:35,unit:"1 pack",emoji:"🧻"},

  // DAILY ESSENTIALS
  {id:124,name:"Jaggery",category:"Daily Essentials",price:55,unit:"500 g",emoji:"🍯"},
  {id:125,name:"Papad",category:"Daily Essentials",price:45,unit:"200 g",emoji:"🥠"},
  {id:126,name:"Pickle",category:"Daily Essentials",price:65,unit:"200 g",emoji:"🫙"},
  {id:127,name:"Puffed Rice / Mandakki",category:"Daily Essentials",price:35,unit:"500 g",emoji:"🍚"},
  {id:128,name:"Tamarind",category:"Daily Essentials",price:40,unit:"250 g",emoji:"🟤"},
  {id:129,name:"Jaggery Powder",category:"Daily Essentials",price:60,unit:"500 g",emoji:"🍯"},
  {id:130,name:"Incense Sticks",category:"Daily Essentials",price:25,unit:"1 pack",emoji:"🪔"}
];

const categoryIcons = {
  "All":"🛍️",
  "Vegetables":"🥦",
  "Fruits":"🍎",
  "Dairy & Eggs":"🥛",
  "Rice & Grains":"🌾",
  "Pulses & Dal":"🫘",
  "Oil & Masala":"🫙",
  "Snacks & Biscuits":"🍪",
  "Beverages":"🧃",
  "Bakery & Breakfast":"🍞",
  "Dry Fruits & Nuts":"🥜",
  "Personal Care":"🧴",
  "Household":"🧹",
  "Daily Essentials":"🛒"
};

const categories = [
  ["All",categoryIcons.All],
  ...Object.keys(categoryIcons)
    .filter(x => x !== "All")
    .map(x => [x,categoryIcons[x]])
];

let activeCategory = "All";
let cart = JSON.parse(localStorage.getItem("gb_cart") || "{}");
let customer = JSON.parse(localStorage.getItem("gb_customer") || "null");
let orders = JSON.parse(localStorage.getItem("gb_orders") || "[]");

const $ = id => document.getElementById(id);
const cash = n => "₹" + Number(n).toFixed(0);

const safe = s => String(s ?? "").replace(/[&<>"']/g,c => ({
  "&":"&amp;",
  "<":"&lt;",
  ">":"&gt;",
  '"':"&quot;",
  "'":"&#39;"
}[c]));

function save() {
  localStorage.setItem("gb_cart",JSON.stringify(cart));
  localStorage.setItem("gb_customer",JSON.stringify(customer));
  localStorage.setItem("gb_orders",JSON.stringify(orders));
}

function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.remove("hidden");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => $("toast").classList.add("hidden"),2200);
}

function navigate(page) {
  document.querySelectorAll(".page").forEach(x => x.classList.remove("active"));

  $(page + "Page").classList.add("active");

  document.querySelectorAll(".nav-item").forEach(x => {
    x.classList.toggle("active",x.dataset.page === page);
  });

  if (page === "cart") renderCart();
  if (page === "account") renderAccount();

  window.scrollTo({top:0,behavior:"smooth"});
}

function renderCategories() {
  $("categories").innerHTML = categories.map(([name,emoji]) =>
    `<button class="category ${name === activeCategory ? "active" : ""}" data-cat="${safe(name)}">
      <span>${emoji}</span>${safe(name)}
    </button>`
  ).join("");

  document.querySelectorAll("[data-cat]").forEach(b => {
    b.onclick = () => {
      activeCategory = b.dataset.cat;
      renderCategories();
      renderProducts();
    };
  });
}

function renderProducts() {
  const input = $("searchInput");
  const query = input.value.trim().toLowerCase();

  const list = products.filter(p => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const searchable = `${p.name} ${p.category} ${p.unit}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });

  $("productHeading").textContent = query
    ? "Search results"
    : activeCategory === "All"
      ? "All kirana essentials"
      : activeCategory;

  $("resultCount").textContent = list.length + " items";

  $("searchMessage").textContent = query
    ? `Showing ${list.length} result(s) for “${input.value.trim()}”`
    : "Browse everyday groceries and local kirana items.";

  $("noResults").classList.toggle("hidden",list.length > 0);

  $("products").innerHTML = list.map(p =>
    `<article class="product">
      <div class="photo">${p.emoji}</div>
      <small>${safe(p.category)} · ${safe(p.unit)}</small>
      <h3>${safe(p.name.trim())}</h3>
      <div class="product-foot">
        <b class="price">${cash(p.price)}</b>
        <button class="add" data-add="${p.id}">+ ADD</button>
      </div>
    </article>`
  ).join("");

  document.querySelectorAll("[data-add]").forEach(b => {
    b.onclick = () => add(Number(b.dataset.add));
  });
}

function add(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  cart[id] = (cart[id] || 0) + 1;

  save();
  updateCount();
  toast(p.name.trim() + " added to basket");
}

function updateCount() {
  $("cartCount").textContent = Object.values(cart)
    .reduce((a,b) => a + Number(b),0);
}

function entries() {
  return Object.entries(cart)
    .map(([id,quantity]) => ({
      p:products.find(x => x.id === Number(id)),
      qty:Number(quantity)
    }))
    .filter(x => x.p && x.qty > 0);
}

function subtotal() {
  return entries().reduce((sum,x) => sum + x.p.price * x.qty,0);
}

function renderCart() {
  const list = entries();

  $("cartItems").innerHTML = list.length
    ? list.map(({p,qty}) =>
      `<div class="cart-row">
        <div class="cart-emoji">${p.emoji}</div>
        <div class="cart-info">
          <b>${safe(p.name.trim())}</b>
          <small>${cash(p.price)} · ${safe(p.unit)}</small>
        </div>
        <div class="qty">
          <button aria-label="Decrease" onclick="qty(${p.id},-1)">−</button>
          <b>${qty}</b>
          <button aria-label="Increase" onclick="qty(${p.id},1)">+</button>
        </div>
        <b>${cash(p.price * qty)}</b>
      </div>`
    ).join("")
    : `<div class="empty">
        🧺
        <h3>Your basket is empty</h3>
        <p>Choose products from your neighbourhood kirana store.</p>
        <button class="primary" onclick="navigate('home')">Explore groceries</button>
      </div>`;

  $("cartSummary").innerHTML = list.length
    ? `<div class="line"><span>Subtotal</span><b>${cash(subtotal())}</b></div>
       <div class="line"><span>Delivery charge</span><b>₹20</b></div>
       <div class="line total"><span>Total</span><b>${cash(subtotal()+20)}</b></div>
       <button class="primary wide" onclick="checkout()">Proceed to checkout →</button>
       <p class="muted">College demo checkout. No payment is collected.</p>`
    : "";

  updateCount();
}

function qty(id,change) {
  cart[id] = (cart[id] || 0) + change;

  if (cart[id] <= 0) {
    delete cart[id];
  }

  save();
  renderCart();
}

function openModal(html) {
  $("modalBody").innerHTML = html;
  $("backdrop").classList.remove("hidden");
  $("modal").classList.remove("hidden");
}

function closeModal() {
  $("backdrop").classList.add("hidden");
  $("modal").classList.add("hidden");
}

function showLogin() {
  openModal(`
    <small class="eyebrow">YOUR GRAMABASKET ACCOUNT</small>
    <h2>Login / Create account</h2>
    <p class="muted">Demo login: enter your name and a 10-digit mobile number.</p>

    <form id="loginForm">
      <div class="field">
        <label>Your name</label>
        <input name="name" required maxlength="60" placeholder="Enter your name">
      </div>

      <div class="field">
        <label>Mobile number</label>
        <input name="phone" required pattern="[0-9]{10}" maxlength="10"
          inputmode="numeric" placeholder="10-digit mobile number">
      </div>

      <button class="primary wide">Continue</button>
    </form>
  `);

  $("loginForm").onsubmit = e => {
    e.preventDefault();

    const d = Object.fromEntries(new FormData(e.target));

    customer = {
      name:d.name.trim(),
      phone:d.phone
    };

    save();
    closeModal();
    renderAccount();
    toast("Welcome to Gramabasket!");
  };
}

function renderAccount() {
  $("accountPanel").innerHTML = customer
    ? `<div class="profile">
        <div class="avatar">👤</div>
        <div>
          <h3>${safe(customer.name)}</h3>
          <p>+91 ${safe(customer.phone)}</p>
        </div>
        <button class="add" onclick="logout()">Log out</button>
      </div>`
    : `<div class="profile">
        <div class="avatar">👋</div>
        <div>
          <h3>Welcome, shopper!</h3>
          <p>Login to place and track demo orders.</p>
        </div>
        <button class="primary" onclick="showLogin()">Login</button>
      </div>`;
}

function logout() {
  customer = null;
  save();
  renderAccount();
  toast("Logged out");
}

function checkout() {
  if (!entries().length) {
    return toast("Your basket is empty");
  }

  if (!customer) {
    return showLogin();
  }

  openModal(`
    <small class="eyebrow">ONE LAST STEP</small>
    <h2>Delivery details</h2>
    <p class="muted">Demo checkout only. No real payment or delivery is arranged.</p>

    <form id="checkoutForm">
      <div class="field">
        <label>Customer name</label>
        <input name="name" required value="${safe(customer.name)}">
      </div>

      <div class="field">
        <label>Mobile number</label>
        <input name="phone" required pattern="[0-9]{10}" maxlength="10"
          value="${safe(customer.phone)}">
      </div>

      <div class="field">
        <label>Deliv
