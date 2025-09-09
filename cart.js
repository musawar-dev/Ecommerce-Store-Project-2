// js/cart.js
(function () {
  const CART_KEY = 'perform_store_cart_v1';
  function getCart() { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); }
  function saveCart(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); window.updateCartBadge(); }

  window.addToCart = function (productId, qty = 1) {
    const prod = (window.PRODUCTS || []).find(p => p.id === productId);
    if (!prod) return;
    const cart = getCart();
    const item = cart.find(i => i.id === productId);
    if (item) { item.qty = (item.qty || 1) + qty; } else { cart.push({ id: prod.id, title: prod.title, price: prod.price, poster: prod.images[0], qty: qty }); }
    saveCart(cart);
  };

  window.updateQty = function (id, qty) {
    let cart = getCart();
    cart = cart.map(i => i.id === id ? { ...i, qty: Math.max(1, qty) } : i).filter(i => i.qty > 0);
    saveCart(cart); renderCartPage();
  };

  window.removeFromCart = function (id) {
    let cart = getCart();
    cart = cart.filter(i => i.id !== id);
    saveCart(cart); renderCartPage();
  };

  function calcTotals(cart) {
    const subtotal = cart.reduce((s, i) => s + (i.price * (i.qty || 1)), 0);
    const shipping = subtotal > 10000 ? 0 : 250;
    const total = subtotal + shipping;
    return { subtotal, shipping, total };
  }

  function renderCartPage() {
    const container = document.getElementById('cartContainer');
    const summary = document.getElementById('cartSummary');
    if (!container || !summary) return;
    const cart = getCart();
    if (cart.length === 0) { container.innerHTML = '<p class="message">Your cart is empty.</p>'; summary.innerHTML = ''; return; }

    container.innerHTML = '';
    cart.forEach(i => {
      const row = document.createElement('div'); row.className = 'cart-item';
      row.innerHTML = `
        <img src="${i.poster}?auto=format&fit=crop&w=400&q=60" alt="${i.title}">
        <div style="flex:1">
          <div style="font-weight:700">${i.title}</div>
          <div>PKR ${i.price.toLocaleString()}</div>
          <div style="margin-top:6px">
            Qty: <input type="number" class="qty-small" value="${i.qty}" min="1" style="width:70px;padding:6px;border-radius:6px;border:1px solid #ddd" />
            <button class="btn" data-remove="${i.id}">Remove</button>
          </div>
        </div>
      `;
      container.appendChild(row);
    });

    container.querySelectorAll('.qty-small').forEach((input, idx) => {
      input.addEventListener('change', (e) => {
        const val = parseInt(e.target.value || '1', 10);
        const id = getCart()[idx].id;
        window.updateQty(id, val);
      });
    });

    container.querySelectorAll('[data-remove]').forEach(btn => {
      btn.addEventListener('click', () => { window.removeFromCart(btn.getAttribute('data-remove')); });
    });

    const totals = calcTotals(cart);
    summary.innerHTML = `
      <div class="cart-summary">
        <div><strong>Subtotal:</strong> PKR ${totals.subtotal.toLocaleString()}</div>
        <div><strong>Shipping:</strong> PKR ${totals.shipping.toLocaleString()}</div>
        <div style="font-size:1.1rem;margin-top:8px"><strong>Total:</strong> PKR ${totals.total.toLocaleString()}</div>
        <div class="center-row" style="margin-top:12px">
          <button class="btn btn-primary" onclick="alert('Checkout flow - demo')">Proceed to Checkout</button>
        </div>
      </div>
    `;
  }

  window.renderCartPage = renderCartPage;
  document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('cartContainer')) renderCartPage();
    window.updateCartBadge();
  });
})();
