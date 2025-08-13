const cart = [];
const cartCount = document.getElementById('cart-count');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const openCartBtn = document.getElementById('open-cart');
const closeCartBtn = document.getElementById('close-cart');
const cartPanel = document.getElementById('cart-panel');
const cartOverlay = document.getElementById('cart-overlay');

function updateCart() {
  cartItemsEl.innerHTML = '';
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price * item.qty;
    const div = document.createElement('div');
    div.classList.add('cart-item');
    div.innerHTML = `
      <span>${item.name} x${item.qty}</span>
      <span>R$ ${(item.price * item.qty).toFixed(2)}</span>
      <button data-index="${index}">🗑</button>
    `;
    cartItemsEl.appendChild(div);
  });
  cartTotalEl.textContent = total.toFixed(2);
  cartCount.textContent = cart.reduce((acc, i) => acc + i.qty, 0);
}

document.querySelectorAll('.add-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.card');
    const name = card.dataset.name;
    const price = parseFloat(card.dataset.price);
    const existing = cart.find(p => p.name === name);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, qty: 1 });
    }
    updateCart();
  });
});

cartItemsEl.addEventListener('click', e => {
  if (e.target.tagName === 'BUTTON') {
    const index = e.target.dataset.index;
    cart.splice(index, 1);
    updateCart();
  }
});

openCartBtn.addEventListener('click', () => {
  cartPanel.classList.add('active');
  cartOverlay.classList.add('active');
});

closeCartBtn.addEventListener('click', () => {
  cartPanel.classList.remove('active');
  cartOverlay.classList.remove('active');
});

cartOverlay.addEventListener('click', () => {
  cartPanel.classList.remove('active');
  cartOverlay.classList.remove('active');
});

document.getElementById('checkout').addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Carrinho vazio!');
  } else {
    alert('Pedido finalizado! Obrigado pela compra.');
    cart.length = 0;
    updateCart();
    cartPanel.classList.remove('active');
    cartOverlay.classList.remove('active');
  }
});
