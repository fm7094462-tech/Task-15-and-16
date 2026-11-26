let productsDiv = document.getElementById('products');
let detailsDiv = document.getElementById('details');
let cartDiv = document.getElementById('cart-container');
let totalElement = document.getElementById('total');

// 
fetch('https://dummyjson.com/products?limit=12')
  .then(res => res.json())
  .then(data => {
    data.products.forEach(product => {
      productsDiv.innerHTML += `
        <div class="card">
          <img src="${product.thumbnail}" onclick="showDetails(${product.id})">
          <h3>${product.title}</h3>
          <p>${product.description.slice(0, 80)}...</p>
          <b>$${product.price}</b><br><br>
          <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      `;
    });
  });

//
function showDetails(id) {
  productsDiv.style.display = 'none';
  cartDiv.style.display = 'none';
  detailsDiv.style.display = 'block';

  fetch(`https://dummyjson.com/products/${id}`)
    .then(res => res.json())
    .then(product => {
      detailsDiv.innerHTML = `
        <img src="${product.thumbnail}" width="300">
        <h1>${product.title}</h1>
        <p>${product.description}</p>
        <b>Price: $${product.price}</b><br>
        <b>Rating: ${product.rating}</b><br>
        <b>Brand: ${product.brand}</b><br><br>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      `;
    });
}

// 
function addToCart(id) {
  fetch(`https://dummyjson.com/products/${id}`)
    .then(res => res.json())
    .then(product => {
      let cart = JSON.parse(localStorage.getItem('cart')) || [];
      cart.push(product);
      localStorage.setItem('cart', JSON.stringify(cart));
      alert('Added to cart');
    });
}

// 
function showCart() {
  productsDiv.style.display = 'none';
  detailsDiv.style.display = 'none';
  cartDiv.style.display = 'flex';
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cartDiv.innerHTML = '';
  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Your cart is empty</p>";
    totalElement.innerHTML = "";
    return;
  }
  let total = 0;
  cart.forEach((product, index) => {
    total += product.price;
    cartDiv.innerHTML += `
      <div class="card">
        <img src="${product.thumbnail}">
        <h3>${product.title}</h3>
        <b>$${product.price}</b><br><br>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });
  totalElement.innerHTML = `Total: $${total}`;
}

function showProducts() {
  productsDiv.style.display = 'flex';
  detailsDiv.style.display = 'none';
  cartDiv.style.display = 'none';
  totalElement.innerHTML = "";
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  showCart();
}