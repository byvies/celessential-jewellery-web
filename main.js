// Mobile drawer
function toggleDrawer() {
  const drawer = document.getElementById('navDrawer');
  const burger = document.getElementById('hamburger');
  const isOpen = drawer.classList.contains('open');
  if (isOpen) {
    closeDrawer();
  } else {
    drawer.classList.add('open');
    burger.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeDrawer() {
  const drawer = document.getElementById('navDrawer');
  const burger = document.getElementById('hamburger');
  drawer.classList.remove('open');
  burger.classList.remove('open');
  document.body.style.overflow = '';
}

// ═══════════════════════════════════════════════════════════
// HOW TO EDIT PRODUCTS (main.js is the only file you need for all 39 products)
//
// Each product in the array below has 5 fields to fill in:
//
//   name:      The product name shown on the card.
//              Example: 'Pearl Bow Bracelet'
//
//   type:      The category — must be exactly one of:
//              'bracelet' | 'keychain' | 'earring' | 'necklace' | 'pin' | 'set'
//
//   price:     A number. Set to 0 to show 'RM —' until you're ready.
//              Example: 25  (displays as "RM 25")
//
//   shopeeUrl: The full URL to YOUR specific Shopee product listing.
//              Example: 'https://shopee.com.my/product/123456/987654'
//              ⚠️  Do NOT include a single quote ' inside the URL or it will break.
//              ⚠️  Always copy the URL directly from your Shopee seller dashboard.
//
//   img:       Path to the product image file.
//              Example: 'images/bracelet-pearl.jpg'
//              → Create an "images" folder next to index.html and put your photos there.
//              → Recommended: square or 3:4 ratio, JPG or WebP format.
//              → Leave as '' (empty string) to show the placeholder until you have a photo.
//
// ═══════════════════════════════════════════════════════════
const GRADIENTS = [
  'linear-gradient(145deg,#f5bfc1,#f0d8cc)',
  'linear-gradient(145deg,#fcd9db,#f5bfc1)',
  'linear-gradient(145deg,#f0d8cc,#fcd9db)',
  'linear-gradient(145deg,#f5bfc1,#fce8e9)',
  'linear-gradient(145deg,#fce8e9,#f5bfc1)',
  'linear-gradient(145deg,#f0d8cc,#f5bfc1)',
];
const PLACEHOLDER_SVG = `<div class="product-img-placeholder"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#c9a99a" stroke-width="1"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>Product Photo</div>`;

const products = [
  // ── BRACELETS (13) ──
  { name: 'y2k Barbie Inspired Beaded', type: 'bracelet', price: 17.90, shopeeUrl: 'https://shopee.com.my/y2k-Barbie-inspired-beaded-bracelet-Celessential-Jewellery-i.957291038.15797874515', img: 'images/y2k-barbie-inspired-beaded-bracelet.webp' },
  { name: 'y2k Aesthetic Pastel Floral Beaded', type: 'bracelet', price: 11.90, shopeeUrl: 'https://shopee.com.my/aesthetic-pastel-floral-beaded-bracelet-y2k-yellow-pink-green-blue-butterfy-flower-Celessential-Jewellery🦋-i.957291038.19885754979', img: 'images/y2k-aesthetic-pastel-floral-beaded-bracelet.webp' },
  { name: 'Studio Ghibli Beaded', type: 'bracelet', price: 21.90, shopeeUrl: 'https://shopee.com.my/studio-ghibli-beaded-bracelets-spirited-away-howl’s-moving-castle-totoro-mononoke-Celessential-Jewellery-i.957291038.23756315928', img: 'images/studio-ghibli-beaded-bracelet.webp' },
  { name: 'Bracelet 4', type: 'bracelet', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  { name: 'Bracelet 5', type: 'bracelet', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  { name: 'Bracelet 6', type: 'bracelet', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  { name: 'Bracelet 7', type: 'bracelet', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  { name: 'Bracelet 8', type: 'bracelet', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  { name: 'Bracelet 9', type: 'bracelet', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  { name: 'Bracelet 10', type: 'bracelet', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  { name: 'Bracelet 11', type: 'bracelet', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  { name: 'Bracelet 12', type: 'bracelet', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  { name: 'Bracelet 13', type: 'bracelet', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  // ── KEYCHAINS & PHONE CHARMS (14) ──
  { name: 'y2k Handmade Beaded', type: 'keychain', price: 8.20, shopeeUrl: 'https://shopee.com.my/y2k-handmade-beaded-keychain-phone-charms-Celessential-Jewellery-gantungan-i.957291038.19591319750', img: 'images/y2k-beaded-keychain.webp' },
  { name: 'y2k Butterfly Beaded', type: 'keychain', price: 7.90, shopeeUrl: 'https://shopee.com.my/y2k-butterfly-beaded-keychain-and-phone-charms-Celessential-Jewellery-i.957291038.21282429735', img: 'images/y2k-butterfly-beaded-keychain.webp' },
  { name: 'wave to earth Inspired', type: 'keychain', price: 8.99, shopeeUrl: 'https://shopee.com.my/wave-to-earth-inspired-keychain-phone-charm-🌊-Celessential-Jewellery-gantungan-i.957291038.22376194405', img: 'images/wave-to-earth-inspired-keychain.webp' },
  { name: 'Christmas Gift', type: 'keychain', price: 8.90, shopeeUrl: 'https://shopee.com.my/Christmas-gift-keychain-phone-charms-christmass-tree-stocking-gingerbread-man-gantungan-i.957291038.53853366373', img: 'images/christmas-gift-keychain.webp' },
  { name: 'Aesthetic Pastel', type: 'keychain', price: 7.90, shopeeUrl: 'https://shopee.com.my/aesthetic-pastel-phone-charm-keychain-Celessential-Jewellery-gantungan-i.957291038.23080602485', img: 'images/aesthetic-pastel-keychain.webp' },
  { name: 'y2k Handmade Aesthetic', type: 'keychain', price: 8.50, shopeeUrl: 'https://shopee.com.my/handmade-aesthetic-y2k-keychain-phone-charm-gantungan-Celessential-Jewelz-i.957291038.23468565919', img: 'images/y2k-handmade-aesthetic-keychain.webp' },
  { name: 'Elegant Pearl Heart Beaded', type: 'keychain', price: 7.90, shopeeUrl: 'https://shopee.com.my/elegant-pearl-heart-beaded-keychain-phone-charm-phone-strap-Celessential-Jewellery-gantungan-i.957291038.20784352376', img: 'images/elegant-pearl-heart-beaded-keychain.webp' },
  { name: 'Coquette Bow Aesthetic Beaded', type: 'keychain', price: 10.90, shopeeUrl: 'https://shopee.com.my/Coquette-bow-aesthetic-beaded-keychain-phone-charm-Celessential-Jewellery-gantungan-i.957291038.28825951386', img: 'images/coquette-bow-aesthetic-beaded-keychain.webp' },
  { name: 'Winter Wonderland Snowflake Beaded', type: 'keychain', price: 9.50, shopeeUrl: 'https://shopee.com.my/winter-wonderland-snowflake-beaded-keychain-phone-charm-❄%EF%B8%8F-christmas-star-gantungan-Celessential-Jewellery-i.957291038.20685720046', img: 'images/winter-wonderland-snowflake-beaded-keychain.webp' },
  { name: 'Matching Sanrio Hello Kitty Friendship', type: 'keychain', price: 8.90, shopeeUrl: 'https://shopee.com.my/matching-sanrio-hello-kitty-friendship-keychains-phone-charms-Celessential-Jewellery-gantungan-i.957291038.22652641574', img: 'images/matching-sanrio-hello-kitty-friendship-keychain.webp' },
  { name: 'Floral-Themed Butterfly Aesthetic', type: 'keychain', price: 15.90, shopeeUrl: 'https://shopee.com.my/floral-themed-butterfly-aesthetic-phone-charm-Celessential-Jewellery-i.957291038.21992214639', img: 'images/floral-themed-butterfly-aesthetic-phone-charm.webp' },
  { name: 'Aesthetic Beaded', type: 'keychain', price: 11.90, shopeeUrl: 'https://shopee.com.my/aesthetic-beaded-phone-charms-Celessential-Jewellery-i.957291038.23726268302', img: 'images/aesthetic-beaded-phone-charm.webp' },
  { name: 'Keychain / Phone Charm 13', type: 'keychain', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  { name: 'Keychain / Phone Charm 14', type: 'keychain', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  // ── EARRINGS (5) ──
  { name: 'Elegant Beaded Waterdrop', type: 'earring', price: 9.90, shopeeUrl: 'https://shopee.com.my/elegant-beaded-waterdrop-earrings-Celessential-Jewellery-i.957291038.21292357261', img: 'images/elegant-beaded-waterdrop-earrings.webp' },
  { name: 'Earring 2', type: 'earring', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  { name: 'Earring 3', type: 'earring', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  { name: 'Earring 4', type: 'earring', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  { name: 'Earring 5', type: 'earring', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  // ── NECKLACES (2) ──
  { name: 'Elegant Heart Pearl', type: 'necklace', price: 25.90, shopeeUrl: 'https://shopee.com.my/elegant-heart-pearl-necklace-Celessential-Jewellery-rantai-i.957291038.23152806902', img: 'images/elegant-heart-pearl-necklace.webp' },
  { name: 'Necklace 2', type: 'necklace', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  // ── PINS (3) ──
  { name: 'wave to earth Inspired', type: 'pin', price: 18.90, shopeeUrl: 'https://shopee.com.my/wave-to-earth-inspired-bag-pin-🌊-Celessential-Jewellery-pin-beg-i.957291038.23176200076', img: 'images/wave-to-earth-inspired-bag-pin.webp' },
  { name: 'Pin 2', type: 'pin', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  { name: 'Pin 3', type: 'pin', price: 0, shopeeUrl: 'https://shopee.com.my', img: '' },
  // ── SETS (2) ──
  { name: 'Cute Cherry Set', type: 'set', price: 18, shopeeUrl: 'https://shopee.com.my/cute-cherry-keychain-and-earrings-set-🍒-coquette-phone-charm-phone-strap-Celessential-Jewellery-gantungan-i.957291038.19884520817', img: 'images/cute-cherry-set.webp' },
  { name: 'Strawberry Beaded Set', type: 'set', price: 34.90, shopeeUrl: 'https://shopee.com.my/strawberry-beaded-necklace-and-earrings🍓-Celessential-Jewellery-rantai-aesthetic-coquette-i.957291038.25941315136', img: 'images/strawberry-beaded-set.webp' },
];

const CATEGORY_LABELS = {
  bracelet: 'Bracelet', keychain: 'Keychain & Phone Charm',
  earring: 'Earring', necklace: 'Necklace', pin: 'Pin', set: 'Set'
};

function renderProducts(filter) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  const filtered = filter === 'all' ? products : products.filter(p => p.type === filter);
  grid.innerHTML = filtered.map((p, i) => {
    const grad = GRADIENTS[i % GRADIENTS.length];
    const imgContent = p.img
      ? `<img src="${p.img}" alt="${p.name}">`
      : PLACEHOLDER_SVG;
    const priceDisplay = p.price > 0 ? `RM ${p.price}` : 'RM —';
    return `
      <div class="product-card">
        <div class="product-img">
          <div class="product-img-bg" style="background:${grad};">${imgContent}</div>
          <div class="product-overlay">
            <button class="shopee-btn" onclick="window.open('${p.shopeeUrl}','_blank')">Buy on Shopee</button>
          </div>
        </div>
        <div class="product-name">${p.name}</div>
        <div class="product-meta">
          <span class="product-type">${CATEGORY_LABELS[p.type] || p.type}</span>
          <span class="product-price">${priceDisplay}</span>
        </div>
      </div>`;
  }).join('');
}

function filterProducts(type, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(type);
}

// FAQ accordion
function toggleFaq(el) {
  const item = el.parentElement;
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!wasOpen) item.classList.add('open');
}

// Init products grid if on products page
renderProducts('all');
