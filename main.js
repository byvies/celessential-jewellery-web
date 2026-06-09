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

// Flip card toggle
function toggleFlip(card) {
  card.classList.toggle('flipped');
}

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
  { name: 'Aesthetic Baby Blue Beaded', type: 'bracelet', price: 12.90, shopeeUrl: 'https://shopee.com.my/aesthetic-baby-blue-beaded-bracelet-Celessential-Jewellery-gelang-i.957291038.22657247645', img: 'images/aesthetic-baby-blue-beaded-bracelet.webp' },
  { name: 'Elegant Tulips Bracelet', type: 'bracelet', price: 15.90, shopeeUrl: 'https://shopee.com.my/elegant-tulips-bracelets-❀˖°-beaded-jewellery-Celessential-Jewellery-i.957291038.22439746248', img: 'images/elegant-tulips-bracelet.webp' },
  { name: 'Aesthetic Seashell Minimalist Beaded', type: 'bracelet', price: 14.50, shopeeUrl: 'https://shopee.com.my/aesthetic-seashell-minimalist-beaded-bracelet-pastel-Celessential-Jewellery-gelang-i.957291038.20095957418', img: 'images/aesthetic-seashell-minimalist-beaded-bracelet.webp' },
  { name: 'Elegant Heart Coquette Matching', type: 'bracelet', price: 19.90, shopeeUrl: 'https://shopee.com.my/elegant-heart-coquette-matching-bracelets-pink-red-friendship-bracelets-Celessential-Jewellery-gelang-i.957291038.23087201771', img: 'images/elegant-heart-coquette-matching-bracelet.webp' },
  { name: 'Flower Heart Bracelet', type: 'bracelet', price: 14.90, shopeeUrl: 'https://shopee.com.my/pink-flower-heart-bracelet-aesthetic-fairy-core-Celessential-Jewellery-gelang-i.957291038.22661702370', img: 'images/flower-heart-bracelet.webp' },
  { name: 'y2k Seashell Island Girl Beaded', type: 'bracelet', price: 19.90, shopeeUrl: 'https://shopee.com.my/pink-seashell-island-girl-beaded-bracelet-🐚-Celessential-Jewellery-gelang-manik-coquette-y2k-beach-i.957291038.27831750736', img: 'images/y2k-seashell-island-girl-beaded-bracelet.webp' },
  { name: 'Elegant Lily of the Valley Heart Beaded', type: 'bracelet', price: 16.90, shopeeUrl: 'https://shopee.com.my/elegant-lily-of-the-valley-white-flower-beaded-bracelet-Celessential-Jewellery-gelang-korean-style-i.957291038.22152508792', img: 'images/elegant-lily-of-the-valley-beaded-bracelet.webp' },
  { name: 'Star Beaded', type: 'bracelet', price: 13.90, shopeeUrl: 'https://shopee.com.my/star-beaded-bracelet-⭐%EF%B8%8F-aesthetic-y2k-Celessential-Jewellery-gelang-i.957291038.22361702590', img: 'images/star-beaded-bracelet.webp' },
  { name: 'Elegant Floral Beaded', type: 'bracelet', price: 12.90, shopeeUrl: 'https://shopee.com.my/elegant-floral-beaded-bracelets-Celessential-Jewellery-gelang-manik-i.957291038.18591392471', img: 'images/elegant-floral-beaded-bracelet.webp' },
  { name: 'Elegant Lily of the Valley Star Beaded', type: 'bracelet', price: 19.90, shopeeUrl: 'https://shopee.com.my/elegant-lily-of-the-valley-white-flower-beaded-bracelet-fairycore-Celessential-Jewellery-gelang-i.957291038.19487013883', img: 'images/elegant-lily-of-the-valley-star-beaded-bracelet.webp' },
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
  { name: 'wave to earth Inspired Beaded', type: 'keychain', price: 15.90, shopeeUrl: 'https://shopee.com.my/wave-to-earth-inspired-beaded-phone-charm-🌊-Celessential-Jewellery-i.957291038.17398684367', img: 'images/wave-to-earth-inspired-beaded-phone-charm.webp' },
  { name: 'y2k Handmade', type: 'keychain', price: 10.50, shopeeUrl: 'https://shopee.com.my/y2k-handmade-phone-charms-keychains-tulip-star-heart-key-Celessential-Jewellery-gantungan-i.957291038.24017764006', img: 'images/y2k-handmade-keychain.webp' },
  // ── EARRINGS (5) ──
  { name: 'Elegant Beaded Waterdrop', type: 'earring', price: 9.90, shopeeUrl: 'https://shopee.com.my/elegant-beaded-waterdrop-earrings-Celessential-Jewellery-i.957291038.21292357261', img: 'images/elegant-beaded-waterdrop-earrings.webp' },
  { name: 'Elegant Butterfly', type: 'earring', price: 7.90, shopeeUrl: 'https://shopee.com.my/elegant-white-maroon-butterfly-earrings-Celessential-Jewellery-coquette-i.957291038.19784582719', img: 'images/elegant-butterfly-earrings.webp' },
  { name: 'y2k Coquette Beaded Elegant', type: 'earring', price: 9.90, shopeeUrl: 'https://shopee.com.my/beaded-elegant-earrings-Celessential-Jewellery-y2k-coquette-i.957291038.23477113795', img: 'images/y2k-coquette-beaded-elegant-earrings.webp' },
  { name: 'Handmade Elegant Floral Sakura', type: 'earring', price: 14.90, shopeeUrl: 'https://shopee.com.my/handmade-elegant-floral-pink-green-sakura-earrings-Celessential-Jewellery-i.957291038.23986599393', img: 'images/handmade-elegant-floral-sakura-earrings.webp' },
  { name: 'Elegant Glass Pearl Heart', type: 'earring', price: 14.90, shopeeUrl: 'https://shopee.com.my/elegant-glass-pearl-white-and-soft-pink-heart-earrings-classy-coquette-y2k-Celessential-Jewellery-i.957291038.22555830583', img: 'images/elegant-glass-pearl-heart-earrings.webp' },
  // ── NECKLACES (2) ──
  { name: 'Elegant Heart Pearl', type: 'necklace', price: 25.90, shopeeUrl: 'https://shopee.com.my/elegant-heart-pearl-necklace-Celessential-Jewellery-rantai-i.957291038.23152806902', img: 'images/elegant-heart-pearl-necklace.webp' },
  { name: 'Aesthetic Handmade', type: 'necklace', price: 12.90, shopeeUrl: 'https://shopee.com.my/Aesthetic-Handmade-Necklaces-CelessentialJewellery-i.957291038.22425977279', img: 'images/aesthetic-handmade-necklace.webp' },
  // ── PINS (3) ──
  { name: 'wave to earth Inspired', type: 'pin', price: 18.90, shopeeUrl: 'https://shopee.com.my/wave-to-earth-inspired-bag-pin-🌊-Celessential-Jewellery-pin-beg-i.957291038.23176200076', img: 'images/wave-to-earth-inspired-bag-pin.webp' },
  { name: 'Coquette Beaded Bow', type: 'pin', price: 10.90, shopeeUrl: 'https://shopee.com.my/Beaded-bow-hair-pins-♡-coquette-Celessential-Jewellery-i.957291038.22629495065', img: 'images/coquette-beaded-bow-hair-pin.webp' },
  { name: 'y2k Beaded', type: 'pin', price: 15.90, shopeeUrl: 'https://shopee.com.my/earth-tone-mushroom-butterfly-beaded-bag-pin-y2k-fairy-core-Celessential-Jewellery-i.957291038.10399924688', img: 'images/y2k-beaded-bag-pin.webp' },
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
    const priceDisplay = p.price > 0 ? `RM ${p.price.toFixed(2)}` : 'RM —';
    return `
      <div class="product-card" onclick="toggleFlip(this)">
        <div class="product-card-inner">
          <div class="product-card-front">
            <div class="flip-hint">↻ Tap</div>
            <div class="product-img">
              <div class="product-img-bg" style="background:${grad};">${imgContent}</div>
              <div class="product-overlay">
                <button class="shopee-btn" onclick="event.stopPropagation();window.open('${p.shopeeUrl}','_blank')">Buy on Shopee</button>
              </div>
            </div>
            <div class="product-name">${p.name}</div>
            <div class="product-meta">
              <span class="product-type">${CATEGORY_LABELS[p.type] || p.type}</span>
              <span class="product-price">${priceDisplay}</span>
            </div>
          </div>
          <div class="product-card-back">
            <div class="card-back-title">${p.name}</div>
            <div class="card-back-divider"></div>
            <div class="card-back-info">
              <div class="card-back-row">
                <div class="card-back-row-icon">✦</div>
                <div class="card-back-row-text">
                  <div class="card-back-row-label">Variations</div>
                  <div class="card-back-row-value">TBC</div>
                </div>
              </div>
              <div class="card-back-row">
                <div class="card-back-row-icon">⊡</div>
                <div class="card-back-row-text">
                  <div class="card-back-row-label">Sizing Chart</div>
                  <div class="card-back-row-value">TBC</div>
                </div>
              </div>
            </div>
            <button class="card-back-shopee" onclick="event.stopPropagation();window.open('${p.shopeeUrl}','_blank')">Buy on Shopee</button>
          </div>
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


renderProducts('all');

// ── FAB: lift above footer when footer is visible ──
(function () {
  const GAP = 12; // px breathing room between FAB and footer top

  function adjustFab() {
    const fab = document.getElementById('feedbackFab');
    const footer = document.querySelector('footer');
    if (!fab || !footer) return;

    const footerRect = footer.getBoundingClientRect();
    const viewportH = window.innerHeight;

    // How many px of the footer are currently visible in the viewport
    const footerVisible = Math.max(0, viewportH - footerRect.top);

    if (footerVisible > 0) {
      // Lift the FAB so its bottom edge clears the top of the visible footer
      fab.style.bottom = (footerVisible + GAP) + 'px';
    } else {
      // Footer not visible — restore to CSS default
      fab.style.bottom = '';
    }
  }

  window.addEventListener('scroll', adjustFab, { passive: true });
  window.addEventListener('resize', adjustFab, { passive: true });
  // Run once on load in case page starts scrolled
  adjustFab();
})();
