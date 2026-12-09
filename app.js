/* ============================================================
   Bread Boutique Dansoman — interactions
   ============================================================ */

const WHATSAPP_NUMBER = '233555668899';
const DISPLAY_PHONE = '055 566 8899';

/* ---------------- Product catalogue (exactly 8) ---------------- */
const FALLBACK_IMG =
  'https://live.staticflickr.com/220/498218286_045913a213_b.jpg';

const PRODUCTS = [
  {
    id: 'butter',
    name: 'Butter Bread',
    blurb:
      'Soft, rich, classic golden Ghanaian butter loaf with a tender, pillowy crumb.',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Tin_Loaf_-_one_slash_in_the_crust.jpg/960px-Tin_Loaf_-_one_slash_in_the_crust.jpg',
    alt: 'Soft golden Ghanaian butter loaf, sliced on a wooden board',
  },
  {
    id: 'sugar',
    name: 'Sugar Bread',
    blurb:
      'Sweet, fluffy, glossy-topped Ghanaian staple bread baked fresh daily.',
    img: 'https://live.staticflickr.com/220/498218286_045913a213_b.jpg',
    alt: 'Glossy-topped split tin loaf of sweet Ghanaian sugar bread',
  },
  {
    id: 'milk',
    name: 'Milk Bread',
    blurb: 'Extra-creamy, milky soft loaf with a delicate golden crust.',
    img: 'https://live.staticflickr.com/3843/15108741120_29b730fd1f_b.jpg',
    alt: 'Creamy soft milk bread loaf with a golden crust, sliced open',
  },
  {
    id: 'tuna',
    name: 'Tuna Bread',
    blurb: 'Thick slices stuffed with savory, seasoned Ghanaian tuna filling.',
    img: 'https://live.staticflickr.com/4020/4710221659_74d150a0cc_b.jpg',
    alt: 'Thick slices of soft bread stuffed with savory seasoned tuna filling',
  },
  {
    id: 'coconut',
    name: 'Coconut Bread',
    blurb: 'Sweet, fragrant loaf baked with rich shredded coconut.',
    img: 'https://live.staticflickr.com/1211/929963755_a741c73100_b.jpg',
    alt: 'Sweet fragrant coconut loaf sliced to show the coconut swirl',
  },
  {
    id: 'fruit',
    name: 'Fruit Bread',
    blurb:
      'Dense, sweet loaf generously studded with raisins and dried fruits.',
    img: 'https://live.staticflickr.com/6055/6274216810_c754aac2cc_b.jpg',
    alt: 'Dense sweet fruit loaf sliced open, studded with raisins and dried fruits',
  },
  {
    id: 'marble',
    name: 'Marble Bread',
    blurb: 'Soft vanilla and rich cocoa dough swirled together in every slice.',
    img: 'https://live.staticflickr.com/3695/9356926494_cfd5a153d3_b.jpg',
    alt: 'Marble loaf with soft vanilla and rich cocoa dough swirled together',
  },
  {
    id: 'burger',
    name: 'Burger Rolls',
    preorder: true,
    blurb:
      'Soft, golden sesame and plain burger buns baked to order — pre-order only.',
    img: 'https://live.staticflickr.com/5466/17548847920_8e8f3c0c29_b.jpg',
    alt: 'Soft golden burger buns, sesame and plain, freshly baked to order',
  },
];

/* ---------------- State ---------------- */
const order = new Map(); // id -> qty
let fulfilment = 'Delivery';

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* ---------------- Render product grid ---------------- */
const grid = $('#product-grid');

function productCardHTML(p, index) {
  const qty = order.get(p.id) || 0;
  return `
  <article class="product-card card-in${qty > 0 ? ' is-in-order' : ''}" data-id="${p.id}" style="animation-delay:${index * 45}ms">
    <div class="product-media">
      <img src="${p.img}" alt="${p.alt}" loading="lazy" data-fallback />
      ${p.preorder ? '<span class="preorder-badge">Pre-order</span>' : ''}
      ${qty > 0 ? `<span class="in-order-pill" data-qty-pill="${p.id}">${qty} in order</span>` : ''}
    </div>

    <div class="flex flex-1 flex-col p-4 sm:p-5">
      <h3 class="font-serif text-lg font-600 leading-snug text-espresso sm:text-xl">${p.name}</h3>
      <p class="mt-2 flex-1 text-sm leading-relaxed text-espresso-mute">${p.blurb}</p>

      <div class="mt-4" data-action-slot>
        <button type="button" class="btn-primary add-btn w-full !py-3 !text-sm" data-add="${p.id}">
          Add to Order
        </button>
      </div>
      <p class="card-in-order-note hidden" data-in-order-note="${p.id}"></p>
    </div>
  </article>`;
}

function renderGrid() {
  grid.innerHTML = PRODUCTS.map((p, i) => productCardHTML(p, i)).join('');
  PRODUCTS.forEach((p) =>
    syncCardState(grid.querySelector(`[data-id="${p.id}"]`), p),
  );
}

function syncCardState(card, product) {
  if (!card) return;
  const qty = order.get(product.id) || 0;
  card.classList.toggle('is-in-order', qty > 0);

  // qty pill on the image
  let pill = card.querySelector('[data-qty-pill]');
  if (qty > 0) {
    if (!pill) {
      pill = document.createElement('span');
      pill.className = 'in-order-pill';
      pill.dataset.qtyPill = product.id;
      $('.product-media', card).appendChild(pill);
    }
    pill.textContent = `${qty} in order`;
  } else if (pill) {
    pill.remove();
  }

  // note under the button
  const note = card.querySelector('[data-in-order-note]');
  note.classList.toggle('hidden', qty === 0);
  if (qty > 0) {
    const unit = product.preorder
      ? qty > 1
        ? 'packs'
        : 'pack'
      : qty > 1
        ? 'loaves'
        : 'loaf';
    note.textContent = `✓ ${qty} ${unit} in your order — adjust below`;
  }
}

/* ---------------- Order state ---------------- */
function setQty(id, delta) {
  const current = order.get(id) || 0;
  const next = Math.max(0, Math.min(24, current + delta));
  if (next === 0) order.delete(id);
  else order.set(id, next);

  const product = PRODUCTS.find((p) => p.id === id);
  if (delta > 0 && next === current + 1 && current === 0) {
    showToast(`${product.name} added to your order`);
  }

  renderSummary();
  syncCardState(grid.querySelector(`[data-id="${id}"]`), product);
}

function renderSummary() {
  const lines = Array.from(order.entries());
  const totalQty = lines.reduce((sum, [, q]) => sum + q, 0);

  const listEl = $('#order-lines');
  const emptyEl = $('#order-empty');
  const totalsEl = $('#order-totals');
  const clearBtn = $('#clear-order');

  emptyEl.classList.toggle('hidden', lines.length > 0);
  listEl.classList.toggle('hidden', lines.length === 0);
  totalsEl.classList.toggle('hidden', lines.length === 0);
  clearBtn.classList.toggle('hidden', lines.length === 0);

  listEl.innerHTML = lines
    .map(([id, qty]) => {
      const p = PRODUCTS.find((x) => x.id === id);
      const unit =
        qty > 1
          ? p.preorder
            ? 'packs'
            : 'loaves'
          : p.preorder
            ? 'pack'
            : 'loaf';
      return `
      <li class="order-line">
        <img src="${p.img}" alt="" class="h-11 w-11 shrink-0 rounded-lg object-cover" data-fallback />
        <div class="min-w-0 flex-1">
          <p class="line-name truncate">${p.name}${p.preorder ? ' <span class="text-ochre-dark">(pre-order)</span>' : ''}</p>
          <p class="line-meta">${qty} × ${unit}${qty > 1 ? 's' : ''}</p>
        </div>
        <div class="qty-stepper">
          <button type="button" class="qty-btn" data-step="-1" data-id="${p.id}" aria-label="Remove one ${p.name}">−</button>
          <span class="qty-value">${qty}</span>
          <button type="button" class="qty-btn" data-step="1" data-id="${p.id}" aria-label="Add one ${p.name}">+</button>
        </div>
      </li>`;
    })
    .join('');

  $('#total-qty').textContent = totalQty;
  $('#total-fulfilment').textContent = fulfilment;

  // Hide the "no items" error once something is selected
  if (lines.length > 0) hideError('#err-items');

  // Floating bar (hidden when the order box is on screen)
  const bar = $('#order-bar');
  bar.classList.toggle('translate-y-full', lines.length === 0 || orderInView);
  $('#bar-count').textContent = totalQty;
  $('#bar-label').textContent =
    totalQty === 0
      ? 'No items yet'
      : `${totalQty} item${totalQty > 1 ? 's' : ''} in your order`;

  hydrateFallbacks(listEl);
}

/* ---------------- WhatsApp message builder ---------------- */
function buildMessage(encoded = false) {
  const name = $('#cust-name').value.trim();
  const phone = $('#cust-phone').value.trim();
  const address = $('#cust-address').value.trim();

  const lines = Array.from(order.entries()).map(([id, qty]) => {
    const p = PRODUCTS.find((x) => x.id === id);
    const unit =
      qty > 1
        ? p.preorder
          ? 'packs'
          : 'loaves'
        : p.preorder
          ? 'pack'
          : 'loaf';
    return `• ${p.name} — ${qty} ${unit}`;
  });

  const body = [
    '🍞 *Bread Boutique Dansoman — Order*',
    '',
    '*My order:*',
    ...lines,
    '',
    `*Name:* ${name}`,
    `*Phone:* ${phone}`,
    fulfilment === 'Delivery'
      ? `*Delivery address:* ${address}`
      : '*Fulfilment:* Pickup (Takeaway)',
    fulfilment === 'Delivery' ? '*Fulfilment:* Delivery' : '',
    '',
    `📍 6 25th St, Dansoman, Accra (Plus Code HP7J+C6)`,
    'Please confirm availability. Medaase! 🙏',
  ]
    .filter(Boolean)
    .join('\n');

  return encoded ? encodeURIComponent(body) : body;
}

/* ---------------- Validation + submit ---------------- */
function showError(sel, inputSel) {
  $(sel).hidden = false;
  if (inputSel) $(inputSel).classList.add('is-invalid');
}
function hideError(sel, inputSel) {
  const el = $(sel);
  if (el) el.hidden = true;
  if (inputSel) $(inputSel).classList.remove('is-invalid');
}
function clearErrors() {
  [
    '#err-name',
    '#err-phone',
    '#err-address',
    '#err-mode',
    '#err-items',
  ].forEach((s) => hideError(s));
  ['#cust-name', '#cust-phone', '#cust-address', '#cust-mode'].forEach((s) =>
    $(s).classList.remove('is-invalid'),
  );
}

function validate() {
  clearErrors();
  let ok = true;
  let firstBad = null;

  if (order.size === 0) {
    showError('#err-items');
    ok = false;
    firstBad = firstBad || $('#order-empty');
  }

  const name = $('#cust-name').value.trim();
  if (name.length < 2) {
    showError('#err-name', '#cust-name');
    ok = false;
    firstBad = firstBad || $('#cust-name');
  }

  const phone = $('#cust-phone').value.trim();
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 9) {
    showError('#err-phone', '#cust-phone');
    ok = false;
    firstBad = firstBad || $('#cust-phone');
  }

  fulfilment = $('#cust-mode').value;
  if (fulfilment !== 'Delivery' && fulfilment !== 'Pickup') {
    showError('#err-mode', '#cust-mode');
    ok = false;
    firstBad = firstBad || $('#cust-mode');
  }

  if (fulfilment === 'Delivery' && $('#cust-address').value.trim().length < 3) {
    showError('#err-address', '#cust-address');
    ok = false;
    firstBad = firstBad || $('#cust-address');
  }

  if (firstBad && typeof firstBad.focus === 'function')
    firstBad.focus({ preventScroll: false });
  return ok;
}

function sendOrder(e) {
  e.preventDefault();
  if (!validate()) {
    showToast('Please complete the highlighted fields');
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${buildMessage(true)}`;
  window.open(url, '_blank', 'noopener');
  showToast('Opening WhatsApp with your order…');
}

/* ---------------- Toast ---------------- */
let toastTimer;
function showToast(msg) {
  const toast = $('#toast');
  $('#toast-msg').textContent = msg;
  toast.classList.remove('translate-y-3', 'opacity-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(
    () => toast.classList.add('translate-y-3', 'opacity-0'),
    2100,
  );
}

/* ---------------- Fallback images ---------------- */
function hydrateFallbacks(scope = document) {
  $$('img[data-fallback]', scope).forEach((img) => {
    if (img.dataset.fbBound) return;
    img.dataset.fbBound = '1';
    img.addEventListener('error', () => {
      if (img.dataset.fbDone) return;
      img.dataset.fbDone = '1';
      img.src = FALLBACK_IMG;
    });
  });
}

/* ---------------- Global click delegation ---------------- */
document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    setQty(addBtn.dataset.add, 1);
    return;
  }

  const stepBtn = e.target.closest('[data-step]');
  if (stepBtn) {
    setQty(stepBtn.dataset.id, Number(stepBtn.dataset.step));
    return;
  }
});

/* ---------------- Form wiring ---------------- */
$('#order-form').addEventListener('submit', sendOrder);

// Live fulfilment tracking + error clearing on input
$('#cust-mode').addEventListener('change', () => {
  fulfilment = $('#cust-mode').value;
  renderSummary();
  hideError('#err-mode', '#cust-mode');
  if (fulfilment !== 'Delivery') hideError('#err-address', '#cust-address');
});

[
  ['#cust-name', '#err-name'],
  ['#cust-phone', '#err-phone'],
  ['#cust-address', '#err-address'],
].forEach(([field, err]) => {
  $(field).addEventListener('input', () => hideError(err, field));
});

$('#clear-order').addEventListener('click', () => {
  if (order.size === 0) return;
  order.clear();
  renderGrid();
  hydrateFallbacks(grid);
  renderSummary();
  showToast('Order cleared');
});

/* ---------------- Navigation ---------------- */
const menuBtn = $('#menu-btn');
const mobileMenu = $('#mobile-menu');

menuBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('hidden') === false;
  menuBtn.setAttribute('aria-expanded', String(open));
  $('#menu-icon-open').classList.toggle('hidden', open);
  $('#menu-icon-close').classList.toggle('hidden', !open);
});

$$('.mobile-link').forEach((link) =>
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
    $('#menu-icon-open').classList.remove('hidden');
    $('#menu-icon-close').classList.add('hidden');
  }),
);

const nav = $('#site-nav');
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 12);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Active link highlighting
const sections = ['#breads', '#preorder', '#reviews', '#location']
  .map((id) => document.querySelector(id))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = `#${entry.target.id}`;
      $$('.nav-link').forEach((a) =>
        a.classList.toggle('is-active', a.getAttribute('href') === id),
      );
    });
  },
  { rootMargin: '-45% 0px -50% 0px' },
);

sections.forEach((s) => sectionObserver.observe(s));

/* ---------------- Reveal on scroll ---------------- */
const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
);

$$('.reveal').forEach((el) => revealObserver.observe(el));

/* Safety net: reveal anything already at or above the fold */
let revealTick = false;
function revealFallback() {
  if (revealTick) return;
  revealTick = true;
  requestAnimationFrame(() => {
    revealTick = false;
    $$('.reveal:not(.is-visible)').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight - 20) {
        el.classList.add('is-visible');
      }
    });
  });
}
window.addEventListener('scroll', revealFallback, { passive: true });
window.addEventListener('resize', revealFallback);
revealFallback();

/* ---------------- Jump-to-order pulse ---------------- */
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href="#preorder"]');
  if (!link) return;
  setTimeout(() => {
    const target = order.size === 0 ? $('#order-empty') : $('#order-lines');
    target.classList.add('pulse-target');
    setTimeout(() => target.classList.remove('pulse-target'), 2400);
  }, 650);
});

/* ---------------- Floating bar: hide while the order box is on screen ---- */
let orderInView = false;
const orderSection = $('#preorder');
if (orderSection) {
  new IntersectionObserver(
    (entries) => {
      orderInView = entries[0].isIntersecting;
      renderSummary();
    },
    { threshold: 0.08 },
  ).observe(orderSection);
}

/* ---------------- Init ---------------- */
$('#year').textContent = new Date().getFullYear();
renderGrid();
hydrateFallbacks(document);
renderSummary();
