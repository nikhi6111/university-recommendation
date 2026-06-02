// ─────────────────────────────────────────────────────────
//   LuxeShop — E-Commerce JavaScript
// ─────────────────────────────────────────────────────────

// ── Product Data ─────────────────────────────────────────
const PRODUCTS = [
  { id:1,  name:'Pro Wireless Headphones', cat:'electronics', price:129.99, old:199.99, badge:'sale',     rating:4.8, reviews:1240, grad:'linear-gradient(135deg,#0f0c29,#302b63,#24243e)' },
  { id:2,  name:'Designer Leather Jacket', cat:'fashion',     price:89.99,  old:149.99, badge:'hot',      rating:4.7, reviews:842,  grad:'linear-gradient(135deg,#f093fb,#f5576c)' },
  { id:3,  name:'Smart Home Hub',          cat:'electronics', price:59.99,  old:null,   badge:'new',      rating:4.9, reviews:328,  grad:'linear-gradient(135deg,#4facfe,#00f2fe)' },
  { id:4,  name:'Premium Yoga Mat',        cat:'sports',      price:44.99,  old:69.99,  badge:'sale',     rating:4.6, reviews:2100, grad:'linear-gradient(135deg,#43e97b,#38f9d7)' },
  { id:5,  name:'Luxury Face Serum',       cat:'beauty',      price:34.99,  old:55.00,  badge:'sale',     rating:4.9, reviews:678,  grad:'linear-gradient(135deg,#f6d365,#fda085)' },
  { id:6,  name:'Modern Desk Lamp',        cat:'home',        price:49.99,  old:null,   badge:'new',      rating:4.5, reviews:415,  grad:'linear-gradient(135deg,#667eea,#764ba2)' },
  { id:7,  name:'Ultra-Slim Laptop Stand', cat:'electronics', price:39.99,  old:59.99,  badge:'sale',     rating:4.7, reviews:931,  grad:'linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)' },
  { id:8,  name:'Floral Summer Dress',     cat:'fashion',     price:54.99,  old:85.00,  badge:'hot',      rating:4.8, reviews:1560, grad:'linear-gradient(135deg,#ff9a9e,#fecfef)' },
  { id:9,  name:'Ceramic Plant Pots Set',  cat:'home',        price:28.99,  old:42.00,  badge:'sale',     rating:4.6, reviews:287,  grad:'linear-gradient(135deg,#a18cd1,#fbc2eb)' },
  { id:10, name:'Running Shoes Pro',       cat:'sports',      price:119.99, old:159.99, badge:'hot',      rating:4.9, reviews:3200, grad:'linear-gradient(135deg,#0ba360,#3cba92)' },
  { id:11, name:'Vitamin C Glow Cream',    cat:'beauty',      price:24.99,  old:null,   badge:'new',      rating:4.7, reviews:892,  grad:'linear-gradient(135deg,#f7971e,#ffd200)' },
  { id:12, name:'Bestselling Novel Set',   cat:'books',       price:19.99,  old:35.00,  badge:'sale',     rating:4.8, reviews:445,  grad:'linear-gradient(135deg,#764ba2,#667eea)' },
];

// ── State ─────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('luxe_cart') || '[]');
let currentFilter = 'all';
let visibleCount = 8;

// ── Init ──────────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1200);
  renderProducts();
  updateCartUI();
  startCountdown();
  generateParticles();
  initScrollAnimations();
  animateStats();
});

// ── Particles ─────────────────────────────────────────────
function generateParticles() {
  const container = document.getElementById('particles');
  const colors = ['#6c63ff','#ff6584','#43e97b','#f5576c','#a78bfa'];
  for (let i = 0; i < 22; i++) {
    const el = document.createElement('div');
    el.className = 'particle';
    const size = Math.random() * 10 + 4;
    el.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      --dur:${Math.random()*6+5}s;
      --delay:${Math.random()*3}s;
      --ty:${-(Math.random()*80+20)}px;
    `;
    container.appendChild(el);
  }
}

// ── Navbar Scroll ─────────────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  const backTop = document.getElementById('backTop');
  nav.classList.toggle('scrolled', window.scrollY > 60);
  backTop.classList.toggle('show', window.scrollY > 400);
});

// ── Mobile Menu ───────────────────────────────────────────
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  const hamburger = document.getElementById('hamburger');
  links.classList.toggle('mobile-open');
  hamburger.classList.toggle('open');
}

// ── Search ────────────────────────────────────────────────
function toggleSearch() {
  document.getElementById('searchBar').classList.toggle('open');
  if (document.getElementById('searchBar').classList.contains('open')) {
    document.querySelector('.search-bar input').focus();
  }
}
function liveSearch(query) {
  const q = query.toLowerCase().trim();
  document.querySelectorAll('.product-card').forEach(card => {
    const name = card.querySelector('.product-name').textContent.toLowerCase();
    const cat  = card.querySelector('.product-cat').textContent.toLowerCase();
    card.style.display = (!q || name.includes(q) || cat.includes(q)) ? '' : 'none';
  });
}

// ── Cart ──────────────────────────────────────────────────
function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, grad: product.grad, qty: 1 });
  }
  localStorage.setItem('luxe_cart', JSON.stringify(cart));
  updateCartUI();
  showToast(`✓ "${product.name}" added to cart`);
  animateCartBadge();
}
function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  localStorage.setItem('luxe_cart', JSON.stringify(cart));
  updateCartUI();
}
function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const badge = document.getElementById('cartBadge');
  const badgeDrawer = document.getElementById('cartBadgeDrawer');
  const totalEl = document.getElementById('cartTotal');
  badge.textContent = count;
  badge.classList.toggle('show', count > 0);
  badgeDrawer.textContent = count;
  totalEl.textContent = `$${total.toFixed(2)}`;
  renderCartItems();
}
function renderCartItems() {
  const container = document.getElementById('cartItems');
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="30" stroke="currentColor" stroke-width="2"/><path d="M20 26h24l-3 14H23L20 26z" stroke="currentColor" stroke-width="2"/><circle cx="27" cy="44" r="2" fill="currentColor"/><circle cx="37" cy="44" r="2" fill="currentColor"/><path d="M16 22h4l2 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <p>Your cart is empty</p>
      </div>`;
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        <div style="width:100%;height:100%;background:${item.grad};border-radius:6px;"></div>
      </div>
      <div class="cart-item-info">
        <h5>${item.name}</h5>
        <span>$${(item.price * item.qty).toFixed(2)}</span>
        ${item.qty > 1 ? `<small style="color:var(--text-muted);font-size:0.75rem;">× ${item.qty}</small>` : ''}
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
    </div>`).join('');
}
function animateCartBadge() {
  const badge = document.getElementById('cartBadge');
  badge.style.transform = 'scale(1.5)';
  setTimeout(() => badge.style.transform = 'scale(1)', 250);
}
function checkout() {
  if (cart.length === 0) { showToast('Your cart is empty!'); return; }
  showToast('🎉 Order placed! Thank you for shopping.');
  cart = [];
  localStorage.removeItem('luxe_cart');
  updateCartUI();
  toggleCart();
}

// ── Products ──────────────────────────────────────────────
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const filtered = currentFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.cat === currentFilter);
  const visible = filtered.slice(0, visibleCount);
  grid.innerHTML = visible.map((p, i) => productCard(p, i)).join('');
}
function productCard(p, i) {
  const badgeMap = { sale:'badge-sale', new:'badge-new', hot:'badge-hot' };
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '');
  return `
  <div class="product-card" style="animation-delay:${i * 0.07}s" data-cat="${p.cat}" data-id="${p.id}">
    <div class="product-img">
      <div class="p-img" style="background:${p.grad};"></div>
      ${p.badge ? `<span class="product-badge ${badgeMap[p.badge]}">${p.badge}</span>` : ''}
      <div class="product-actions">
        <button class="action-btn" onclick="wishlist(${p.id})" title="Wishlist">♡</button>
        <button class="action-btn" onclick="quickView(${p.id})" title="Quick view">👁</button>
      </div>
    </div>
    <div class="product-info">
      <p class="product-cat">${p.cat}</p>
      <h3 class="product-name">${p.name}</h3>
      <div class="product-rating">
        <span class="stars-sm">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}</span>
        <span class="rating-count">(${p.reviews.toLocaleString()})</span>
      </div>
      <div class="product-price">
        <div>
          <span class="price-current">$${p.price.toFixed(2)}</span>
          ${p.old ? `<span class="price-old">$${p.old.toFixed(2)}</span>` : ''}
        </div>
        <button class="btn-add-cart" onclick="addToCart(${p.id})">+ Cart</button>
      </div>
    </div>
  </div>`;
}
function filterProducts(cat, btn) {
  currentFilter = cat;
  visibleCount = 8;
  if (btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  renderProducts();
  if (cat !== 'all') {
    document.getElementById('products').scrollIntoView({ behavior:'smooth', block:'start' });
  }
}
function loadMore() {
  const filtered = currentFilter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === currentFilter);
  if (visibleCount >= filtered.length) { showToast('All products loaded!'); return; }
  visibleCount += 4;
  renderProducts();
}
function wishlist(id) {
  const p = PRODUCTS.find(p => p.id === id);
  showToast(`♡ "${p.name}" added to wishlist`);
}
function quickView(id) {
  const p = PRODUCTS.find(p => p.id === id);
  showToast(`👁 Quick view: ${p.name}`);
}

// ── Countdown Timer ───────────────────────────────────────
function startCountdown() {
  const end = new Date();
  end.setDate(end.getDate() + 2);
  end.setHours(23, 59, 59, 0);
  function tick() {
    const now = Date.now();
    const diff = Math.max(0, end - now);
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('days').textContent  = String(d).padStart(2,'0');
    document.getElementById('hours').textContent = String(h).padStart(2,'0');
    document.getElementById('mins').textContent  = String(m).padStart(2,'0');
    document.getElementById('secs').textContent  = String(s).padStart(2,'0');
  }
  tick();
  setInterval(tick, 1000);
}

// ── Testimonials ──────────────────────────────────────────
function scrollTestimonials(dir) {
  const track = document.getElementById('testimonialsTrack');
  track.scrollBy({ left: dir * 344, behavior:'smooth' });
}

// ── Newsletter ────────────────────────────────────────────
function subscribe(e) {
  e.preventDefault();
  const email = e.target.querySelector('input').value;
  showToast(`🎉 Subscribed with ${email}!`);
  e.target.reset();
}

// ── Toast ─────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── Scroll Animations ─────────────────────────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal, .reveal-up').forEach(el => observer.observe(el));
}

// ── Stats Counter ─────────────────────────────────────────
function animateStats() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat-num').forEach(el => {
          const target = parseInt(el.dataset.target, 10);
          let start = 0;
          const step = target / 60;
          const timer = setInterval(() => {
            start += step;
            if (start >= target) { el.textContent = target; clearInterval(timer); }
            else { el.textContent = Math.floor(start); }
          }, 25);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });
  const statsEl = document.querySelector('.hero-stats');
  if (statsEl) observer.observe(statsEl);
}

// ── Smooth anchor scrolling ───────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior:'smooth', block:'start' });
      const links = document.querySelector('.nav-links');
      if (links.classList.contains('mobile-open')) toggleMenu();
    }
  });
});
