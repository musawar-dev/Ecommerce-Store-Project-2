// js/product.js
(function () {
  const detailEl = document.getElementById('productDetail');
  function getIdFromUrl() { const u = new URL(location.href); return u.searchParams.get('id'); }

  function toast(msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
    setTimeout(() => t.classList.add('show'), 10);
    setTimeout(() => t.classList.remove('show'), 2000);
    setTimeout(() => t.remove(), 2400);
  }

  function render() {
    const id = getIdFromUrl();
    if (!detailEl) return;
    if (!id) { detailEl.innerHTML = '<p class="message">Product not found.</p>'; return; }
    const prod = (window.PRODUCTS || []).find(p => p.id === id);
    if (!prod) { detailEl.innerHTML = '<p class="message">Product not found.</p>'; return; }

    detailEl.innerHTML = `
      <div class="product-detail">
        <div class="product-gallery">
          <img src="${prod.images[0]}?auto=format&fit=crop&w=900&q=60" alt="${prod.title}">
        </div>
        <div class="product-info">
          <h2>${prod.title}</h2>
          <div class="product-row"><div class="price">PKR ${prod.price.toLocaleString()}</div><div class="badge">${prod.rating}★</div></div>
          <p class="muted">Category: ${prod.category} • Stock: ${prod.stock}</p>
          <p style="margin-top:12px">${prod.description}</p>
          <div style="margin-top:12px;display:flex;gap:8px;align-items:center">
            <label for="qty">Qty:</label>
            <input id="qty" type="number" value="1" min="1" max="${prod.stock}" class="qty-input" />
            <button id="addToCartBtn" class="btn btn-primary">Add to Cart</button>
            <button id="backBtn" class="btn">Back</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('addToCartBtn').addEventListener('click', () => {
      const qty = parseInt(document.getElementById('qty').value || '1', 10);
      addToCart(prod.id, qty);
      toast('Added to cart');
      window.updateCartBadge();
    });
    document.getElementById('backBtn').addEventListener('click', () => history.back());
  }
  document.addEventListener('DOMContentLoaded', render);
})();
