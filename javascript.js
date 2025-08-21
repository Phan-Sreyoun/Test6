
const products = [
  { id: 1, name: "Pkor Lorn", price: 10, image: "IMG/1.jpg" },
  { id: 2, name: "Chuk", price: 10, image: "IMG/2.jpeg" },
  { id: 3, name: "Romdoul", price: 10, image: "IMG/3.jpeg" },
  { id: 4, name: "Angkeadey", price: 10, image: "IMG/4.jpg" },
  { id: 5, name: "Kolab", price: 10, image: "IMG/5.jpeg" },
  { id: 6, name: "Tirk Dos", price: 10, image: "IMG/6.jpg" },
  { id: 7, name: "Norkoreach", price: 10, image: "IMG/7jpg.jpg" }
];


const productList = document.getElementById('productList');
const searchInput = document.getElementById('searchInput');
const orderItems = document.getElementById('orderItems');
let cart = [];

function loadProducts(filtered = products) {
  productList.innerHTML = '';
  filtered.forEach(product => {
    const col = document.createElement('div');
    col.className = 'col-md-3';
    col.innerHTML = `
      <div class="card">
        <img src="${product.image}" class="card-img-top" alt="${product.name}">
        <div class="card-body">
          <h5 class="card-title">${product.name}</h5>
          <p>$${product.price}</p>
          <button class="btn btn-primary" onclick="orderProduct(${product.id})">Order</button>
        </div>
      </div>`;
    productList.appendChild(col);
  });
}

function orderProduct(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  document.getElementById('orderSummary').style.display = 'block';
  renderCart();
}

function renderCart() {
  orderItems.innerHTML = '';
  cart.forEach((item, index) => {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.innerHTML = `${item.name} - $${item.price} 
      <button class="btn btn-sm btn-danger" onclick="removeItem(${index})">X</button>`;
    orderItems.appendChild(li);
  });
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
  if (cart.length === 0) document.getElementById('orderSummary').style.display = 'none';
}

function cancelOrder() {
  cart = [];
  renderCart();
  document.getElementById('orderSummary').style.display = 'none';
  alert("Order cancelled");
}

function pay() {
  if (cart.length === 0) {
    alert("Cart is empty!");
  } else {
    alert("Payment Successful!");
    cancelOrder();
  }
}

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  loadProducts(filtered);
});

loadProducts();
