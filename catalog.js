// js/catalog.js
(function () {
    const grid = document.getElementById('productsGrid') || document.getElementById('homePreview');
    const loadMoreBtn = document.getElementById('loadMoreProducts') || document.getElementById('loadMoreBtn');
    const messageEl = document.getElementById('catalogMessage') || document.getElementById('message');
    const categorySelect = document.getElementById('filterCategory');
    const sortSelect = document.getElementById('sortSelect');
    const minPriceInput = document.getElementById('minPrice');
    const maxPriceInput = document.getElementById('maxPrice');
    const applyFilterBtn = document.getElementById('applyFilterBtn');

    const pageSize = 8;
    let page = 1;
    let items = window.PRODUCTS || [];
    let filtered = items.slice();
    let query = '';

    function initCategories() {
        if (!categorySelect) return;
        const cats = [...new Set(items.map(i => i.category))].sort();
        cats.forEach(c => {
            const o = document.createElement('option'); o.value = c; o.textContent = c; categorySelect.appendChild(o);
        });
    }

    function readInitialQuery() {
        const u = new URL(location.href);
        const q = u.searchParams.get('q') || '';
        if (q) { query = q; const searchInput = document.getElementById('miniSearchInput2') || document.getElementById('miniSearchInput'); if (searchInput) searchInput.value = q; applyFilters(); }
    }

    function renderCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
      <img class="product-thumb" src="${product.images[0]}?auto=format&fit=crop&w=900&q=60" alt="${product.title}" loading="lazy" decoding="async">
      <div class="product-body">
        <div class="product-title">${product.title}</div>
        <div class="product-short">${product.short}</div>
        <div class="product-row">
          <div class="price">PKR ${product.price.toLocaleString()}</div>
          <div class="badge">${product.rating}★</div>
        </div>
        <div class="card-actions">
          <button class="btn btn-primary btn-details" data-id="${product.id}">Details</button>
          <button class="btn btn-fav btn-add" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    `;
        return card;
    }

    function renderPage(reset = false) {
        if (!grid) return;
        if (reset) { grid.innerHTML = ''; page = 1; }
        const start = (page - 1) * pageSize;
        const chunk = filtered.slice(start, start + pageSize);
        if (chunk.length === 0 && page === 1) {
            if (messageEl) messageEl.textContent = 'No products found.';
            if (loadMoreBtn) loadMoreBtn.style.display = 'none';
            return;
        }
        chunk.forEach(p => {
            const node = renderCard(p);
            grid.appendChild(node);
        });
        attachCardEvents();
        if (filtered.length > page * pageSize) { if (loadMoreBtn) loadMoreBtn.style.display = 'inline-block'; } else { if (loadMoreBtn) loadMoreBtn.style.display = 'none'; }
        if (messageEl) messageEl.textContent = '';
    }

    function attachCardEvents() {
        document.querySelectorAll('.btn-details').forEach(btn => {
            btn.removeEventListener('click', goDetails);
            btn.addEventListener('click', goDetails);
        });
        document.querySelectorAll('.btn-add').forEach(btn => {
            btn.removeEventListener('click', quickAdd);
            btn.addEventListener('click', quickAdd);
        });
    }

    function goDetails(e) {
        const id = e.currentTarget.dataset.id;
        window.location.href = `product.html?id=${encodeURIComponent(id)}`;
    }

    function quickAdd(e) {
        const id = e.currentTarget.dataset.id;
        const prod = items.find(p => p.id === id);
        if (!prod) return;
        addToCart(prod.id, 1);
        showToast(`${prod.title} added to cart`);
        window.updateCartBadge();
    }

    function applyFilters() {
        const cat = categorySelect ? categorySelect.value : '';
        const sort = sortSelect ? sortSelect.value : 'default';
        const minP = minPriceInput ? parseInt(minPriceInput.value || '0', 10) : 0;
        const maxP = maxPriceInput ? parseInt(maxPriceInput.value || '9999999', 10) : 9999999;

        filtered = items.filter(p => {
            if (cat && p.category !== cat) return false;
            if (p.price < minP || p.price > maxP) return false;
            if (query) {
                const q = query.toLowerCase();
                if (!(p.title.toLowerCase().includes(q) || p.short.toLowerCase().includes(q))) return false;
            }
            return true;
        });

        if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
        if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
        if (sort === 'rating-desc') filtered.sort((a, b) => b.rating - b.rating);

        grid.innerHTML = ''; page = 1; renderPage();
    }

    function showToast(msg) {
        const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
        setTimeout(() => t.classList.add('show'), 10);
        setTimeout(() => t.classList.remove('show'), 2000);
        setTimeout(() => t.remove(), 2400);
    }

    document.addEventListener('DOMContentLoaded', () => {
        initCategories();
        readInitialQuery();
        if (!query) { filtered = items.slice(); grid.innerHTML = ''; renderPage(true); }
        if (loadMoreBtn) loadMoreBtn.addEventListener('click', () => { page++; renderPage(); });
        if (applyFilterBtn) applyFilterBtn.addEventListener('click', () => { query = ''; applyFilters(); });
        if (sortSelect) sortSelect.addEventListener('change', () => applyFilters());
        if (categorySelect) categorySelect.addEventListener('change', () => applyFilters());

        // home preview
        const preview = document.getElementById('homePreview');
        if (preview) {
            preview.innerHTML = '';
            const sample = items.slice(0, 4);
            sample.forEach(p => preview.appendChild(renderCard(p)));
            attachCardEvents();
        }
    });

    window.PERFORM_CATALOG = { applyFilters };
})();
