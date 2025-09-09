// js/main.js
(function () {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileBtn2 = document.getElementById('mobileMenuBtn2');
    const mobileMenu2 = document.getElementById('mobileMenu2');

    function toggle(el) { if (!el) return; el.classList.toggle('hidden'); el.setAttribute('aria-hidden', el.classList.contains('hidden')); }

    if (mobileBtn) mobileBtn.addEventListener('click', () => toggle(mobileMenu));
    if (mobileBtn2) mobileBtn2.addEventListener('click', () => toggle(mobileMenu2));

    window.gotoSearch = function () {
        const q = (document.getElementById('miniSearchInput') || { value: '' }).value.trim();
        if (q) window.location.href = `products.html?q=${encodeURIComponent(q)}`;
        else window.location.href = 'products.html';
    };

    window.doProductSearch = function () {
        const q = (document.getElementById('miniSearchInput2') || { value: '' }).value.trim();
        if (q) window.location.href = `products.html?q=${encodeURIComponent(q)}`;
        else window.location.href = 'products.html';
    };

    function updateCartBadge() {
        const cart = JSON.parse(localStorage.getItem('perform_store_cart_v1') || '[]');
        const count = cart.reduce((s, i) => s + (i.qty || 1), 0);
        document.querySelectorAll('.cart-badge').forEach(e => e.textContent = count);
    }
    window.updateCartBadge = updateCartBadge;

    // contact form simple handler
    document.addEventListener('DOMContentLoaded', () => {
        updateCartBadge();
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('contactName').value.trim();
                const email = document.getElementById('contactEmail').value.trim();
                const msg = document.getElementById('contactMessage').value.trim();
                const status = document.getElementById('contactStatus');
                if (!name || !email || !msg) { if (status) status.textContent = 'Please fill all fields.'; return; }
                if (status) status.textContent = 'Message sent (demo). Thank you!';
                contactForm.reset();
            });
        }
    });
})();
