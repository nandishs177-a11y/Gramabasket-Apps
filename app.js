
// ===================================
// GRAMABASKET ONLINE GROCERY APP
// ===================================

// ADD OR EDIT PRODUCTS HERE

const products = [
{id:1,name:"Tomatoes",category:"Vegetables",price:30,unit:"500 g",emoji:"🍅"},
{id:2,name:"Potatoes",category:"Vegetables",price:28,unit:"1 kg",emoji:"🥔"},
{id:3,name:"Onions",category:"Vegetables",price:35,unit:"1 kg",emoji:"🧅"},
{id:4,name:"Carrots",category:"Vegetables",price:40,unit:"500 g",emoji:"🥕"},
{id:5,name:"Spinach",category:"Vegetables",price:25,unit:"1 bunch",emoji:"🥬"},
{id:6,name:"Cauliflower",category:"Vegetables",price:45,unit:"1 piece",emoji:"🥦"},
{id:7,name:"Apples",category:"Fruits",price:120,unit:"1 kg",emoji:"🍎"},
{id:8,name:"Bananas",category:"Fruits",price:50,unit:"1 dozen",emoji:"🍌"},
{id:9,name:"Mangoes",category:"Fruits",price:90,unit:"500 g",emoji:"🥭"},
{id:10,name:"Oranges",category:"Fruits",price:80,unit:"1 kg",emoji:"🍊"},
{id:11,name:"Grapes",category:"Fruits",price:75,unit:"500 g",emoji:"🍇"},
{id:12,name:"Watermelon",category:"Fruits",price:55,unit:"1 piece",emoji:"🍉"},
{id:13,name:"Milk",category:"Dairy",price:30,unit:"500 ml",emoji:"🥛"},
{id:14,name:"Curd",category:"Dairy",price:35,unit:"500 g",emoji:"🥣"},
{id:15,name:"Paneer",category:"Dairy",price:95,unit:"200 g",emoji:"🧀"},
{id:16,name:"Butter",category:"Dairy",price:58,unit:"100 g",emoji:"🧈"},
{id:17,name:"Rice",category:"Staples",price:70,unit:"1 kg",emoji:"🍚"},
{id:18,name:"Toor Dal",category:"Staples",price:110,unit:"1 kg",emoji:"🫘"},
{id:19,name:"Wheat Flour",category:"Staples",price:48,unit:"1 kg",emoji:"🌾"},
{id:20,name:"Cooking Oil",category:"Staples",price:145,unit:"1 L",emoji:"🫗"},
{id:21,name:"Sugar",category:"Staples",price:45,unit:"1 kg",emoji:"🍚"},
{id:22,name:"Tea Powder",category:"Beverages",price:85,unit:"250 g",emoji:"🍵"},
{id:23,name:"Orange Juice",category:"Beverages",price:65,unit:"1 L",emoji:"🧃"},
{id:24,name:"Biscuits",category:"Snacks",price:25,unit:"1 pack",emoji:"🍪"},
{id:25,name:"Potato Chips",category:"Snacks",price:20,unit:"1 pack",emoji:"🍟"},
{id:26,name:"Bread",category:"Bakery",price:40,unit:"1 pack",emoji:"🍞"},
{id:27,name:"Eggs",category:"Dairy",price:75,unit:"6 pieces",emoji:"🥚"},
{id:28,name:"Coconut",category:"Vegetables",price:35,unit:"1 piece",emoji:"🥥"}
];


// ========================================
// GRAMABASKET - COMPLETE GROCERY CATALOGUE
// ========================================

// All prices are indicative demo prices in INR.
// Change the prices according to your local market.

const products = [

  // VEGETABLES
  {id:1,name:"Tomato",category:"Vegetables",price:30,unit:"500 g",emoji:"🍅"},
  {id:2,name:"Potato",category:"Vegetables",price:30,unit:"1 kg",emoji:"🥔"},
  {id:3,name:"Onion",category:"Vegetables",price:35,unit:"1 kg",emoji:"🧅"},
  {id:4,name:"Carrot",category:"Vegetables",price:40,unit:"500 g",emoji:"🥕"},
  {id:5,name:"Cabbage",category:"Vegetables",price:30,unit:"1 piece",emoji:"🥬"},
  {id:6,name:"Cauliflower",category:"Vegetables",price:40,unit:"1 piece",emoji:"🥦"},
  {id:7,name:"Brinjal",category:"Vegetables",price:35,unit:"500 g",emoji:"🍆"},
  {id:8,name:"Green Chilli",category:"Vegetables",price:15,unit:"100 g",emoji:"🌶️"},
  {id:9,name:"Cucumber",category:"Vegetables",price:30,unit:"500 g",emoji:"🥒"},
  {id:10,name:"Ladies Finger",category:"Vegetables",price:35,unit:"500 g",emoji:"🥒"},
  {id:11,name:"Beans",category:"Vegetables",price:45,unit:"500 g",emoji:"🫛"},
  {id:12,name:"Beetroot",category:"Vegetables",price:35,unit:"500 g",emoji:"🫜"},
  {id:13,name:"Radish",category:"Vegetables",price:25,unit:"500 g",emoji:"🥕"},
  {id:14,name:"Drumstick",category:"Vegetables",price:40,unit:"250 g",emoji:"🌿"},
  {id:15,name:"Spinach",category:"Vegetables",price:20,unit:"1 bunch",emoji:"🥬"},
  {id:16,name:"Coriander Leaves",category:"Vegetables",price:10,unit:"1 bunch",emoji:"🌿"},
  {id:17,name:"Curry Leaves",category:"Vegetables",price:10,unit:"1 bunch",emoji:"🍃"},
  {id:18,name:"Garlic",category:"Vegetables",price:40,unit:"250 g",emoji:"🧄"},
  {id:19,name:"Ginger",category:"Vegetables",price:30,unit:"250 g",emoji:"🫚"},
  {id:20,name:"Capsicum",category:"Vegetables",price:35,unit:"250 g",emoji:"🫑"},

  // FRUITS
  {id:21,name:"Apple",category:"Fruits",price:120,unit:"1 kg",emoji:"🍎"},
  {id:22,name:"Banana",category:"Fruits",price:50,unit:"1 dozen",emoji:"🍌"},
  {id:23,name:"Orange",category:"Fruits",price:80,unit:"1 kg",emoji:"🍊"},
  {id:24,name:"Mango",category:"Fruits",price:100,unit:"1 kg",emoji:"🥭"},
  {id:25,name:"Grapes",category:"Fruits",price:80,unit:"500 g",emoji:"🍇"},
  {id:26,name:"Watermelon",category:"Fruits",price:60,unit:"1 piece",emoji:"🍉"},
  {id:27,name:"Papaya",category:"Fruits",price:50,unit:"1 piece",emoji:"🍈"},
  {id:28,name:"Pomegranate",category:"Fruits",price:140,unit:"1 kg",emoji:"🍎"},
  {id:29,name:"Pineapple",category:"Fruits",price:60,unit:"1 piece",emoji:"🍍"},
  {id:30,name:"Guava",category:"Fruits",price:60,unit:"1 kg",emoji:"🍐"},
  {id:31,name:"Lemon",category:"Fruits",price:30,unit:"250 g",emoji:"🍋"},
  {id:32,name:"Sweet Lime",category:"Fruits",price:70,unit:"1 kg",emoji:"🍊"},
  {id:33,name:"Coconut",category:"Fruits",price:35,unit:"1 piece",emoji:"🥥"},

  // DAIRY AND EGGS
  {id:34,name:"Milk",category:"Dairy",price:30,unit:"500 ml",emoji:"🥛"},
  {id:35,name:"Curd",category:"Dairy",price:35,unit:"500 g",emoji:"🥣"},
  {id:36,name:"Butter",category:"Dairy",price:60,unit:"100 g",emoji:"🧈"},
  {id:37,name:"Paneer",category:"Dairy",price:100,unit:"200 g",emoji:"🧀"},
  {id:38,name:"Cheese",category:"Dairy",price:120,unit:"200 g",emoji:"🧀"},
  {id:39,name:"Ghee",category:"Dairy",price:300,unit:"500 ml",emoji:"🫙"},
  {id:40,name:"Eggs",category:"Dairy",price:75,unit:"6 pieces",emoji:"🥚"},
  {id:41,name:"Buttermilk",category:"Dairy",price:20,unit:"200 ml",emoji:"🥛"},
  {id:42,name:"Milk Powder",category:"Dairy",price:180,unit:"500 g",emoji:"🥛"},

  // RICE AND GRAINS
  {id:43,name:"Regular Rice",category:"Rice & Grains",price:60,unit:"1 kg",emoji:"🍚"},
  {id:44,name:"Basmati Rice",category:"Rice & Grains",price:120,unit:"1 kg",emoji:"🍚"},
  {id:45,name:"Sona Masoori Rice",category:"Rice & Grains",price:75,unit:"1 kg",emoji:"🍚"},
  {id:46,name:"Wheat Flour",category:"Rice & Grains",price:45,unit:"1 kg",emoji:"🌾"},
  {id:47,name:"Ragi Flour",category:"Rice & Grains",price:50,unit:"1 kg",emoji:"🌾"},
  {id:48,name:"Jowar Flour",category:"Rice & Grains",price:55,unit:"1 kg",emoji:"🌾"},
  {id:49,name:"Maida",category:"Rice & Grains",price:40,unit:"1 kg",emoji:"🌾"},
  {id:50,name:"Poha",category:"Rice & Grains",price:45,unit:"500 g",emoji:"🍚"},
  {id:51,name:"Rava",category:"Rice & Grains",price:40,unit:"500 g",emoji:"🌾"},
  {id:52,name:"Sabudana",category:"Rice & Grains",price:50,unit:"500 g",emoji:"⚪"},

  // PULSES AND DAL
  {id:53,name:"Toor Dal",category:"Pulses & Dal",price:120,unit:"1 kg",emoji:"🫘"},
  {id:54,name:"Moong Dal",category:"Pulses & Dal",price:110,unit:"1 kg",emoji:"🫘"},
  {id:55,name:"Chana Dal",category:"Pulses & Dal",price:85,unit:"1 kg",emoji:"🫘"},
  {id:56,name:"Urad Dal",category:"Pulses & Dal",price:115,unit:"1 kg",emoji:"🫘"},
  {id:57,name:"Masoor Dal",category:"Pulses & Dal",price:100,unit:"1 kg",emoji:"🫘"},
  {id:58,name:"Kabuli Chana",category:"Pulses & Dal",price:110,unit:"1 kg",emoji:"🫘"},
  {id:59,name:"Rajma",category:"Pulses & Dal",price:130,unit:"1 kg",emoji:"🫘"},
  {id:60,name:"Green Gram",category:"Pulses & Dal",price:110,unit:"1 kg",emoji:"🫘"},

  // OIL AND GHEE
  {id:61,name:"Sunflower Oil",category:"Oil & Ghee",price:150,unit:"1 litre",emoji:"🫗"},
  {id:62,name:"Groundnut Oil",category:"Oil & Ghee",price:190,unit:"1 litre",emoji:"🫙"},
  {id:63,name:"Coconut Oil",category:"Oil & Ghee",price:180,unit:"1 litre",emoji:"🥥"},
  {id:64,name:"Mustard Oil",category:"Oil & Ghee",price:160,unit:"1 litre",emoji:"🫗"},
  {id:65,name:"Vanaspati",category:"Oil & Ghee",price:110,unit:"1 kg",emoji:"🫙"},

  // SPICES AND MASALA
  {id:66,name:"Turmeric Powder",category:"Spices",price:35,unit:"100 g",emoji:"🟡"},
  {id:67,name:"Red Chilli Powder",category:"Spices",price:45,unit:"100 g",emoji:"🌶️"},
  {id:68,name:"Coriander Powder",category:"Spices",price:35,unit:"100 g",emoji:"🌿"},
  {id:69,name:"Cumin Seeds",category:"Spices",price:45,unit:"100 g",emoji:"🌱"},
  {id:70,name:"Mustard Seeds",category:"Spices",price:25,unit:"100 g",emoji:"🌱"},
  {id:71,name:"Black Pepper",category:"Spices",price:70,unit:"100 g",emoji:"⚫"},
  {id:72,name:"Garam Masala",category:"Spices",price:55,unit:"100 g",emoji:"🫙"},
  {id:73,name:"Sambar Powder",category:"Spices",price:50,unit:"100 g",emoji:"🫙"},
  {id:74,name:"Salt",category:"Spices",price:25,unit:"1 kg",emoji:"🧂"},
  {id:75,name:"Sugar",category:"Spices",price:45,unit:"1 kg",emoji:"🍚"},

  // SNACKS
  {id:76,name:"Biscuits",category:"Snacks",price:20,unit:"1 pack",emoji:"🍪"},
  {id:77,name:"Potato Chips",category:"Snacks",price:20,unit:"1 pack",emoji:"🍟"},
  {id:78,name:"Namkeen",category:"Snacks",price:40,unit:"200 g",emoji:"🥨"},
  {id:79,name:"Chocolate",category:"Snacks",price:30,unit:"1 bar",emoji:"🍫"},
  {id:80,name:"Popcorn",category:"Snacks",price:40,unit:"1 pack",emoji:"🍿"},
  {id:81,name:"Noodles",category:"Snacks",price:15,unit:"1 pack",emoji:"🍜"},
  {id:82,name:"Peanut",category:"Snacks",price:40,unit:"250 g",emoji:"🥜"},
  {id:83,name:"Corn Flakes",category:"Snacks",price:120,unit:"250 g",emoji:"🥣"},

  // BEVERAGES
  {id:84,name:"Tea Powder",category:"Beverages",price:90,unit:"250 g",emoji:"🍵"},
  {id:85,name:"Coffee Powder",category:"Beverages",price:130,unit:"200 g",emoji:"☕"},
  {id:86,name:"Orange Juice",category:"Beverages",price:70,unit:"1 litre",emoji:"🧃"},
  {id:87,name:"Soft Drink",category:"Beverages",price:40,unit:"750 ml",emoji:"🥤"},
  {id:88,name:"Mineral Water",category:"Beverages",price:20,unit:"1 litre",emoji:"💧"},
  {id:89,name:"Health Drink",category:"Beverages",price:220,unit:"500 g",emoji:"🥛"},

  // BAKERY
  {id:90,name:"Bread",category:"Bakery",price:40,unit:"1 pack",emoji:"🍞"},
  {id:91,name:"Bun",category:"Bakery",price:30,unit:"1 pack",emoji:"🥯"},
  {id:92,name:"Cake",category:"Bakery",price:60,unit:"1 pack",emoji:"🍰"},
  {id:93,name:"Rusk",category:"Bakery",price:50,unit:"200 g",emoji:"🍞"},

  // DRY FRUITS
  {id:94,name:"Almonds",category:"Dry Fruits",price:180,unit:"250 g",emoji:"🌰"},
  {id:95,name:"Cashews",category:"Dry Fruits",price:200,unit:"250 g",emoji:"🥜"},
  {id:96,name:"Raisins",category:"Dry Fruits",price:90,unit:"250 g",emoji:"🍇"},
  {id:97,name:"Walnuts",category:"Dry Fruits",price:220,unit:"250 g",emoji:"🌰"},
  {id:98,name:"Dates",category:"Dry Fruits",price:120,unit:"250 g",emoji:"🌴"},

  // PERSONAL CARE
  {id:99,name:"Bath Soap",category:"Personal Care",price:40,unit:"1 piece",emoji:"🧼"},
  {id:100,name:"Shampoo",category:"Personal Care",price:110,unit:"180 ml",emoji:"🧴"},
  {id:101,name:"Toothpaste",category:"Personal Care",price:60,unit:"100 g",emoji:"🪥"},
  {id:102,name:"Toothbrush",category:"Personal Care",price:30,unit:"1 piece",emoji:"🪥"},
  {id:103,name:"Hair Oil",category:"Personal Care",price:90,unit:"200 ml",emoji:"🧴"},
  {id:104,name:"Face Wash",category:"Personal Care",price:120,unit:"100 g",emoji:"🧴"},

  // CLEANING AND HOUSEHOLD
  {id:105,name:"Washing Powder",category:"Household",price:100,unit:"1 kg",emoji:"🧺"},
  {id:106,name:"Dishwash Liquid",category:"Household",price:90,unit:"500 ml",emoji:"🧽"},
  {id:107,name:"Floor Cleaner",category:"Household",price:110,unit:"1 litre",emoji:"🧴"},
  {id:108,name:"Toilet Cleaner",category:"Household",price:95,unit:"500 ml",emoji:"🧴"},
  {id:109,name:"Garbage Bags",category:"Household",price:60,unit:"1 pack",emoji:"🗑️"},
  {id:110,name:"Tissue Paper",category:"Household",price:50,unit:"1 pack",emoji:"🧻"}
];

// ========================================
// CATEGORY MENU
// ========================================

const categories = [
  ["All","🛍️"],
  ["Vegetables","🥦"],
  ["Fruits","🍎"],
  ["Dairy","🥛"],
  ["Rice & Grains","🌾"],
  ["Pulses & Dal","🫘"],
  ["Oil & Ghee","🫙"],
  ["Spices","🌶️"],
  ["Snacks","🍪"],
  ["Beverages","🧃"],
  ["Bakery","🍞"],
  ["Dry Fruits","🥜"],
  ["Personal Care","🧴"],
  ["Household","🧹"]
];


let activeCategory = "All";

let cart = JSON.parse(localStorage.getItem("gb_cart") || "{}");

let customer = JSON.parse(localStorage.getItem("gb_customer") || "null");

let orders = JSON.parse(localStorage.getItem("gb_orders") || "[]");

const $ = id => document.getElementById(id);

const cash = n => "₹" + Number(n).toFixed(0);

const safe = s => String(s ?? "").replace(/[&<>"']/g,c=>({
"&":"&amp;",
"<":"&lt;",
">":"&gt;",
'"':"&quot;",
"'":"&#39;"
}[c]));

// SAVE DATA

function save() {
  localStorage.setItem("gb_cart",JSON.stringify(cart));
  localStorage.setItem("gb_customer",JSON.stringify(customer));
  localStorage.setItem("gb_orders",JSON.stringify(orders));
}

// NOTIFICATION

function toast(s) {
  $("toast").textContent = s;
  $("toast").classList.remove("hidden");

  clearTimeout(toast.t);

  toast.t = setTimeout(() => {
    $("toast").classList.add("hidden");
  },2100);
}

// PAGE NAVIGATION

function navigate(page) {

  document.querySelectorAll(".page").forEach(x =>
    x.classList.remove("active")
  );

  $(page + "Page").classList.add("active");

  document.querySelectorAll(".nav-item").forEach(x =>
    x.classList.toggle("active",x.dataset.page === page)
  );

  if(page === "cart") renderCart();

  if(page === "account") renderAccount();

  scrollTo({top:0,behavior:"smooth"});
}

// CATEGORIES

function renderCategories() {

  $("categories").innerHTML = categories.map(([name,emoji]) => `
    <button class="category ${activeCategory === name ? "active" : ""}"
      data-cat="${name}">
      <span>${emoji}</span>${name}
    </button>
  `).join("");

  document.querySelectorAll("[data-cat]").forEach(b => {

    b.onclick = () => {
      activeCategory = b.dataset.cat;
      renderCategories();
      renderProducts();
    };

  });
}

// SEARCH AND PRODUCTS

function renderProducts() {

  let q = $("searchInput").value.trim().toLowerCase();

  let list = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (`${p.name} ${p.category}`.toLowerCase().includes(q))
  );

  $("productHeading").textContent =
    q ? "Search results" :
    activeCategory === "All" ? "Popular products" :
    activeCategory;

  $("resultCount").textContent = list.length + " items";

  $("searchMessage").textContent = q
    ? `Showing results for “${$("searchInput").value.trim()}”`
    : "";

  $("noResults").classList.toggle("hidden",!!list.length);

  $("products").innerHTML = list.map(p => `
    <article class="product">

      <div class="photo">${p.emoji}</div>

      <small>${p.category} · ${p.unit}</small>

      <h3>${p.name}</h3>

      <div class="product-foot">

        <b class="price">${cash(p.price)}</b>

        <button class="add" data-add="${p.id}">
          + ADD
        </button>

      </div>

    </article>
  `).join("");

  document.querySelectorAll("[data-add]").forEach(b => {
    b.onclick = () => add(+b.dataset.add);
  });

}

// ADD TO CART

function add(id) {

  cart[id] = (cart[id] || 0) + 1;

  save();

  updateCount();

  toast("Added to your basket");
}

// CART COUNT

function updateCount() {

  $("cartCount").textContent =
    Object.values(cart).reduce((a,b) => a+b,0);

}

// CART ITEMS

function entries() {

  return Object.entries(cart)
    .map(([id,qty]) => ({
      p:products.find(x => x.id === +id),
      qty
    }))
    .filter(x => x.p);

}

function subtotal() {

  return entries().reduce(
    (s,x) => s + x.p.price * x.qty,0
  );

}

// CHANGE QUANTITY

function qty(id,n) {

  cart[id] = (cart[id] || 0) + n;

  if(cart[id] <= 0) delete cart[id];

  save();

  updateCount();

  renderCart();

}

// DISPLAY CART

function renderCart() {

  let list = entries();

  $("cartItems").innerHTML = list.length

    ? list.map(({p,qty}) => `

      <div class="cart-row">

        <div class="cart-emoji">${p.emoji}</div>

        <div class="cart-info">
          <b>${p.name}</b>
          <small>${cash(p.price)} · ${p.unit}</small>
        </div>

        <div class="qty">

          <button onclick="qty(${p.id},-1)">−</button>

          <b>${qty}</b>

          <button onclick="qty(${p.id},1)">+</button>

        </div>

      </div>

    `).join("")

    : `
      <div class="empty">
        🧺
        <h3>Your basket is empty</h3>
        <p>Choose fresh products from our store.</p>
        <button class="primary" onclick="navigate('home')">
          Explore products
        </button>
      </div>
    `;

  $("cartSummary").innerHTML = list.length

    ? `
      <div class="line">
        <span>Subtotal</span>
        <b>${cash(subtotal())}</b>
      </div>

      <div class="line">
        <span>Delivery charge</span>
        <b>₹20</b>
      </div>

      <div class="line total">
        <span>Total</span>
        <b>${cash(subtotal()+20)}</b>
      </div>

      <button class="primary wide" onclick="checkout()">
        Proceed to checkout →
      </button>

      <p class="muted">Demo only. No payment is collected.</p>
    `
    : "";

}

// MODAL

function openModal(html) {

  $("modalBody").innerHTML = html;

  $("backdrop").classList.remove("hidden");

  $("modal").classList.remove("hidden");

}

function closeModal() {

  $("backdrop").classList.add("hidden");

  $("modal").classList.add("hidden");

}

// LOGIN

function showLogin() {

  openModal(`

    <small class="eyebrow">YOUR GRAMABASKET ACCOUNT</small>

    <h2>Login / Create account</h2>

    <p class="muted">
      Presentation demo: enter any name and a 10-digit mobile number.
    </p>

    <form id="loginForm">

      <div class="field">
        <label>Your name</label>
        <input name="name" required placeholder="Enter your name">
      </div>

      <div class="field">
        <label>Mobile number</label>
        <input name="phone" required pattern="[0-9]{10}"
          maxlength="10" inputmode="numeric"
          placeholder="10-digit mobile number">
      </div>

      <button class="primary wide">Continue</button>

    </form>

  `);

  $("loginForm").onsubmit = e => {

    e.preventDefault();

    let d = Object.fromEntries(new FormData(e.target));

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

// ACCOUNT

function renderAccount() {

  $("accountPanel").innerHTML = customer

    ? `
      <div class="profile">

        <div class="avatar">👤</div>

        <div>
          <h3>${safe(customer.name)}</h3>
          <p>+91 ${safe(customer.phone)}</p>
        </div>

        <button class="add" onclick="logout()">Log out</button>

      </div>
    `

    : `
      <div class="profile">

        <div class="avatar">👋</div>

        <div>
          <h3>Welcome, shopper!</h3>
          <p>Login to place and track demo orders.</p>
        </div>

        <button class="primary" onclick="showLogin()">Login</button>

      </div>
    `;

}

function logout() {

  customer = null;

  save();

  renderAccount();

  toast("Logged out");

}

// CHECKOUT

function checkout() {

  if(!entries().length)
    return toast("Your basket is empty");

  if(!customer)
    return showLogin();

  openModal(`

    <small class="eyebrow">ONE LAST STEP</small>

    <h2>Delivery details</h2>

    <p class="muted">
      Demo checkout only. No real payment or delivery.
    </p>

    <form id="checkoutForm">

      <div class="field">
        <label>Customer name</label>
        <input name="name" required value="${safe(customer.name)}">
      </div>

      <div class="field">
        <label>Mobile number</label>
        <input name="phone" required pattern="[0-9]{10}"
          maxlength="10" value="${safe(customer.phone)}">
      </div>

      <div class="field">
        <label>Delivery address</label>
        <textarea name="address" required
          placeholder="House number, street, area, city"></textarea>
      </div>

      <div class="field">
        <label>Payment method</label>
        <select name="payment">
          <option>Cash on delivery (demo)</option>
          <option>UPI (demo only)</option>
        </select>
      </div>

      <div class="line total">
        <span>Total</span>
        <b>${cash(subtotal()+20)}</b>
      </div>

      <button class="primary wide">
        Place demo order
      </button>

    </form>

  `);

  $("checkoutForm").onsubmit = e => {

    e.preventDefault();

    let d = Object.fromEntries(new FormData(e.target));

    orders.unshift({

      id:"GB" + Date.now().toString().slice(-7),

      name:d.name,

      phone:d.phone,

      address:d.address,

      payment:d.payment,

      items:entries().map(x => ({
        name:x.p.name,
        qty:x.qty,
        price:x.p.price,
        emoji:x.p.emoji
      })),

      total:subtotal()+20,

      status:"Order placed",

      date:new Date().toLocaleString()

    });

    customer = {
      name:d.name,
      phone:d.phone
    };

    cart = {};

    save();

    updateCount();

    closeModal();

    showTracking();

    toast("Demo order placed successfully!");

  };

}

// ORDER TRACKING

function orderHtml(o) {

  let states = [
    "Order placed",
    "Confirmed",
    "Out for delivery",
    "Delivered"
  ];

  let idx = states.indexOf(o.status);

  return `

    <div class="order">

      <div style="display:flex;justify-content:space-between;gap:8px">

        <h3>${o.id}</h3>

        <span class="status">${o.status}</span>

      </div>

      <p class="muted">
        ${safe(o.date)} ·
        ${o.items.map(i => safe(i.name)+" × "+i.qty).join(", ")}
      </p>

      <div class="track">

        ${states.map((s,i) => `

          <span class="step ${i<=idx ? "done" : ""}">
            <i></i>${s}
          </span>

        `).join("")}

      </div>

      <b>${cash(o.total)}</b>

    </div>

  `;

}

function showTracking() {

  navigate("tracking");

  let mine = customer
    ? orders.filter(o => o.phone === customer.phone)
    : [];

  $("trackingList").innerHTML = mine.length

    ? mine.map(orderHtml).join("")

    : `
      <div class="empty">
        📦
        <h3>No orders yet</h3>
        <p>Place a demo order to see tracking here.</p>
        <button class="primary" onclick="navigate('home')">
          Start shopping
        </button>
      </div>
    `;

}

// ADMIN DASHBOARD

function showAdmin() {

  navigate("admin");

  $("adminPanel").innerHTML = `

    <p class="muted">
      Demo dashboard. Orders are saved in this browser only.
    </p>

    <div class="tabs">

      <button class="active" id="ordersTab">
        Orders (${orders.length})
      </button>

      <button id="productsTab">
        Products (${products.length})
      </button>

    </div>

    <div id="adminContent"></div>

  `;

  renderAdminOrders();

  $("ordersTab").onclick = () => {
    setTab("ordersTab");
    renderAdminOrders();
  };

  $("productsTab").onclick = () => {

    setTab("productsTab");

    $("adminContent").innerHTML = `

      <p class="muted">
        To add or edit products, change the products array at the top of app.js.
      </p>

      <table class="table">

        <tr>
          <th>Product</th>
          <th>Category</th>
          <th>Price</th>
        </tr>

        ${products.map(p => `
          <tr>
            <td>${p.emoji} ${p.name}</td>
            <td>${p.category}</td>
            <td>${cash(p.price)}</td>
          </tr>
        `).join("")}

      </table>

    `;

  };

}

function setTab(id) {

  document.querySelectorAll(".tabs button").forEach(b =>
    b.classList.remove("active")
  );

  $(id).classList.add("active");

}

function renderAdminOrders() {

  $("adminContent").innerHTML = orders.length

    ? `

      <table class="table">

        <tr>
          <th>Order</th>
          <th>Customer</th>
          <th>Total</th>
          <th>Status</th>
        </tr>

        ${orders.map(o => `

          <tr>

            <td>${o.id}</td>

            <td>${safe(o.name)}</td>

            <td>${cash(o.total)}</td>

            <td>

              <select data-status="${o.id}">

                ${[
                  "Order placed",
                  "Confirmed",
                  "Out for delivery",
                  "Delivered"
                ].map(s => `
                  <option ${s===o.status ? "selected" : ""}>
                    ${s}
                  </option>
                `).join("")}

              </select>

            </td>

          </tr>

        `).join("")}

      </table>

    `

    : "<p class='muted'>No demo orders yet.</p>";

  document.querySelectorAll("[data-status]").forEach(s => {

    s.onchange = () => {

      orders.find(o => o.id === s.dataset.status).status = s.value;

      save();

      toast("Order status updated");

      renderAdminOrders();

    };

  });

}

// ABOUT

function showAbout() {

  openModal(`

    <small class="eyebrow">OUR STORY</small>

    <h2>About Gramabasket 🌱</h2>

    <p class="muted">
      Gramabasket is an online grocery store concept designed
      to make everyday shopping simple. Discover fresh fruits,
      vegetables and daily essentials in one convenient place.
    </p>

    <p class="muted">
      College presentation prototype · Demo orders only.
    </p>

  `);

}

// LOCATION

function editLocation() {

  openModal(`

    <small class="eyebrow">DELIVERY LOCATION</small>

    <h2>Where should we deliver?</h2>

    <div class="field">

      <label>Your area / city</label>

      <input id="locationInput"
        placeholder="Enter your area or city"
        value="${safe(localStorage.getItem("gb_location") || "")}">

    </div>

    <button class="primary wide" onclick="saveLocation()">
      Save location
    </button>

  `);

}

function saveLocation() {

  let value = $("locationInput").value.trim();

  if(!value)
    return toast("Enter your location");

  localStorage.setItem("gb_location",value);

  $("locationText").textContent = value;

  closeModal();

}

// INITIALIZE APP

$("searchInput").addEventListener("input",renderProducts);

$("clearSearch").onclick = () => {
  $("searchInput").value = "";
  renderProducts();
};

$("locationText").textContent =
  localStorage.getItem("gb_location") || "Your location";

renderCategories();

renderProducts();

renderAccount();

updateCount();
