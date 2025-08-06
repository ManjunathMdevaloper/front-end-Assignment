const products = [
  { id: 1, name: "Tie-Dye Lounge Set", price: 150, image: "assets/product-1.jpg" },
  { id: 2, name: "Sunburst Tracksuit", price: 150, image: "assets/product-2.jpg" },
  { id: 3, name: "Retro Red Streetwear", price: 150, image: "assets/product-3.jpg" },
  { id: 4, name: "Urban Sportwear Combo", price: 150, image: "assets/product-4.jpg" },
  { id: 5, name: "Oversized Knit & Coat", price: 150, image: "assets/product-5.jpg" },
  { id: 6, name: "Chic Monochrome Blazer", price: 150, image: "assets/product-6.jpg" },
];

const productGrid = document.getElementById("product-grid");
const selectedList = document.getElementById("selected-products");
const discountRow = document.getElementById("discount-row");
const discountEl = document.getElementById("discount");
const subtotalEl = document.getElementById("subtotal");
const addBtn = document.getElementById("add-bundle-btn");

let selected = [];

function renderProducts() {
  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
      <button data-id="${product.id}">Add to Bundle +</button>
    `;
    productGrid.appendChild(card);
  });
}

function updateSidebar() {
  selectedList.innerHTML = "";
  let subtotal = 0;

  selected.forEach(item => {
    const product = products.find(p => p.id === item.id);
    subtotal += product.price * item.qty;

    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${product.image}" />
      <div style="flex:1;">
        ${product.name}<br>$${product.price}
      </div>
      <div class="qty-controls">
        <button data-action="dec" data-id="${product.id}">-</button>
        <span>${item.qty}</span>
        <button data-action="inc" data-id="${product.id}">+</button>
      </div>
    `;
    selectedList.appendChild(li);
  });

  let discount = 0;
  if (selected.length >= 3) {
    discount = subtotal * 0.3;
    discountRow.style.display = "block";
    addBtn.disabled = false;
    addBtn.classList.add("enabled");
    addBtn.textContent = "Add to Cart";
  } else {
    discountRow.style.display = "none";
    addBtn.disabled = true;
    addBtn.classList.remove("enabled");
    addBtn.textContent = "Add 3 Items to Proceed";
  }

  discountEl.textContent = discount.toFixed(2);
  subtotalEl.textContent = (subtotal - discount).toFixed(2);
}

function toggleProduct(id) {
  const found = selected.find(item => item.id === id);
  if (found) {
    selected = selected.filter(item => item.id !== id);
  } else {
    selected.push({ id, qty: 1 });
  }
  updateSidebar();
  updateButtonStates();
}

function updateButtonStates() {
  document.querySelectorAll(".product-card button").forEach(button => {
    const id = parseInt(button.dataset.id);
    if (selected.some(item => item.id === id)) {
      button.textContent = "Added to Bundle ✓";
      button.classList.add("active");
    } else {
      button.textContent = "Add to Bundle +";
      button.classList.remove("active");
    }
  });
}

document.addEventListener("click", e => {
  if (e.target.tagName === "BUTTON" && e.target.dataset.id) {
    const id = parseInt(e.target.dataset.id);
    toggleProduct(id);
  }

  if (e.target.dataset.action) {
    const id = parseInt(e.target.dataset.id);
    const product = selected.find(item => item.id === id);

    if (e.target.dataset.action === "inc") {
      product.qty++;
    } else if (e.target.dataset.action === "dec" && product.qty > 1) {
      product.qty--;
    }
    updateSidebar();
  }
});

addBtn.addEventListener("click", () => {
  if (selected.length >= 3) {
    const bundle = selected.map(item => {
      const product = products.find(p => p.id === item.id);
      return { ...product, qty: item.qty };
    });

    console.log("Bundle Submitted:", bundle);

    // Change button text and style
    addBtn.textContent = "Added to Cart ✓";
    addBtn.style.backgroundColor = "#333";
    addBtn.disabled = true;
    addBtn.classList.remove("enabled");
  }
});

renderProducts();
updateSidebar();
