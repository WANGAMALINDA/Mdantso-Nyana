/* ---------------- DATA ---------------- */
const PRODUCTS = [
  {
    id:'classic-cotton-tee', name:'Classic Cotton Tee', price:320,
    category:'T-Shirts', rating:4.8, reviewCount:24,
    images:[
      'Assets/1.jpg?q=80&w=900&auto=format&fit=crop',
      'Assets/1.jpg?q=80&w=900&auto=format&fit=crop',
      'Assets/1.jpg?q=80&w=900&auto=format&fit=crop'
    ],
    description:'A boxy crewneck in heavyweight combed cotton, cut with a dropped shoulder and finished with a clean ribbed collar. Built to hold its shape wash after wash.',
    sizing:'Runs true to size. Model is 178cm wearing a size S.',
    sustainability:'Woven from responsibly sourced cotton. Produced in a single small run to limit excess stock.'
  },
  {
    id:'oversized-heavyweight-tee', name:'Oversized Heavyweight Tee', price:380,
    category:'T-Shirts', rating:4.6, reviewCount:17,
    images:[
      'Assets/2.jpg?q=80&w=900&auto=format&fit=crop',
      'Assets/2.jpg?q=80&w=900&auto=format&fit=crop',
      'Assets/2.jpg?q=80&w=900&auto=format&fit=crop',
    ],
    description:'A relaxed, oversized tee in 240gsm cotton jersey. Dropped shoulders and a longer hem give it a considered, unstructured drape.',
    sizing:'Oversized fit — size down for a closer silhouette. Model is 180cm wearing a size S.',
    sustainability:'Jersey knitted from a certified low-impact mill. Packaged in compostable garment bags.'
  },
  {
    id:'ribbed-longsleeve-tee', name:'Ribbed Long-Sleeve Tee', price:410,
    category:'T-Shirts', rating:4.9, reviewCount:12,
    images:[
      'Assets/3.jpg?q=80&w=900&auto=format&fit=crop',
      'Assets/3.jpg?q=80&w=900&auto=format&fit=crop',
      'Assets/3.jpg?q=80&w=900&auto=format&fit=crop',
    ],
    description:'A close-cut long-sleeve in fine ribbed cotton, designed to layer under outerwear or stand alone. A quiet crew neckline is the only detail.',
    sizing:'True to size. Model is 175cm wearing a size XS.',
    sustainability:'Cotton rib woven on low-water looms. Made in small batches to eliminate deadstock.'
  },
  {
    id:'onyx-tapered-trouser', name:'Onyx Tapered Trouser', price:540,
    category:'Pants', rating:4.7, reviewCount:29,
    images:[
      'Assets/4.jpg?q=80&w=900&auto=format&fit=crop',
      'Assets/4.jpg?q=80&w=900&auto=format&fit=crop',
      'Assets/4.jpg?q=80&w=900&auto=format&fit=crop',
    ],
    description:'A high-waisted tapered trouser in heavyweight suiting wool. Deep pockets, no visible topstitching.',
    sizing:'True to size, sits at natural waist. Model is 175cm wearing size S.',
    sustainability:'Suiting wool certified to the Responsible Wool Standard.'
  },
  {
    id:'wide-leg-linen-pant', name:'Relaxed Shirt', price:590,
    category:'Pants', rating:5.0, reviewCount:31,
    images:[
      'Assets/5.jpg?q=80&w=900&auto=format&fit=crop',
      'Assets/5.jpg?q=80&w=900&auto=format&fit=crop',
      'Assets/5.jpg?q=80&w=900&auto=format&fit=crop',
    ],
    description:'A fluid wide-leg pant in washed linen, cut with a deep pleat at the waist to fall clean from the hip. Made to move with the season\u2019s heat.',
    sizing:'Runs true to size. Model is 180cm wearing a size S. Dry clean only.',
    sustainability:'European flax linen from a family-run mill in the Karoo. No synthetic lining.'
  },
  {
    id:'relaxed-utility-pant', name:'Relaxed Utility Shirt', price:560,
    category:'Pants', rating:4.5, reviewCount:9,
    images:[
      'Assets/7.jpeg?q=80&w=900&auto=format&fit=crop',
      'Assets/6.jpg?q=80&w=900&auto=format&fit=crop',
      'Assets/6.jpg?q=80&w=900&auto=format&fit=crop',
    ],
    description:'A relaxed straight-leg pant in brushed cotton twill, with a patch cargo pocket at the thigh and an adjustable webbing waistband.',
    sizing:'Relaxed fit — true to size through the waist. Model is 178cm wearing a size S.',
    sustainability:'Cotton twill from recycled fibre blends, milled in Gauteng.'
  }
];

const SIZES = ['XS','S','M','L','XL'];

const REVIEWS = {
  'classic-cotton-tee':[
    {id:'r1', name:'Naledi K.', verified:true, date:'May 2026', rating:5, text:'The cotton is noticeably heavier than anything else in my drawer — holds its shape after a dozen washes. Ordered my usual size and it fit perfectly.', helpful:14},
    {id:'r2', name:'Priya M.', verified:true, date:'April 2026', rating:5, text:'Wore this under a blazer and on its own all week. The ribbed collar keeps its shape better than any tee I\u2019ve owned.', helpful:6}
  ],
  'oversized-heavyweight-tee':[
    {id:'r3', name:'Amahle T.', verified:true, date:'June 2026', rating:4, text:'Great weight and drape. Runs slightly long on me at 165cm but that\u2019s exactly the oversized look I wanted.', helpful:8},
    {id:'r4', name:'Zanele P.', verified:false, date:'March 2026', rating:5, text:'The dropped shoulder is a nice detail you only notice up close. Feels considerably more expensive than the price.', helpful:3}
  ],
  'ribbed-longsleeve-tee':[
    {id:'r5', name:'Thandiwe R.', verified:true, date:'June 2026', rating:5, text:'This is the whole layering piece for winter. Rib is substantial without being stiff, and it keeps its shape all day.', helpful:22},
    {id:'r6', name:'Kagiso M.', verified:true, date:'May 2026', rating:5, text:'Sized down as recommended and it is exactly the close fit shown. Worth the wait for the small production run.', helpful:11}
  ],
  'onyx-tapered-trouser':[
    {id:'r8', name:'Buhle N.', verified:true, date:'June 2026', rating:5, text:'Finally a tailored trouser with real pocket depth. Heavyweight wool holds a crease without ever looking stiff.', helpful:17},
    {id:'r9', name:'Refilwe D.', verified:true, date:'May 2026', rating:4, text:'Great everyday trouser. I sized up half a size for a slightly looser fit through the hip.', helpful:5}
  ],
  'wide-leg-linen-pant':[
    {id:'r7', name:'Lerato S.', verified:true, date:'April 2026', rating:5, text:'Wore this all through a heatwave. The wide leg skims rather than clings, and the linen breathes beautifully.', helpful:9}
  ],
  'relaxed-utility-pant':[
    {id:'r10', name:'Nomvula C.', verified:true, date:'March 2026', rating:4, text:'Gorgeous colour in person and the cargo pocket is actually useful. Adjustable waistband meant I didn\u2019t need alterations.', helpful:4}
  ]
};

const FAQS = [
  {q:'How does Mdantso Nyana sizing work?', a:'Each product page lists specific fit notes and the model\u2019s height and size for reference. Most pieces run true to size; oversized styles are flagged on the product page with a sizing recommendation.'},
  {q:'What is your returns policy?', a:'Unworn pieces with tags attached can be returned within 14 days of delivery for a full refund.'},
  {q:'Where are your pieces made?', a:'Every piece is designed and produced in small runs in South Africa, working with mills and studios in Gauteng and the Karoo.'},
  {q:'How long does delivery take?', a:'Standard delivery within South Africa takes 2\u20134 working days. Made-to-order pieces are noted on the product page with an extended timeline.'},
  {q:'Do you offer alterations?', a:'Complimentary in-store hemming is available on select pieces, noted individually on the product page.'}
];

/* ---------------- STATE ---------------- */
let bag = [];
let wishlist = new Set();
let recentlyViewed = [];
let helpfulVotes = new Set();
let searchQuery = '';
let maxPrice = 1700;
const PRICE_CEILING = 1700;
let openFaq = null;
let quickViewId = null;

/* ---------------- HELPERS ---------------- */
function renderStars(rating){
  const full = Math.round(rating);
  return '<span class="stars">' + '★'.repeat(full) + '☆'.repeat(5-full) + '</span>';
}

function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(()=> t.classList.remove('show'), 2200);
}

function toggleWishlist(id, btnEl){
  if(wishlist.has(id)){ wishlist.delete(id); showToast('Removed from Saved'); }
  else { wishlist.add(id); showToast('Saved for later'); }
  document.getElementById('wishCount').textContent = wishlist.size;
  if(btnEl) btnEl.classList.toggle('active', wishlist.has(id));
}

function trackRecentlyViewed(id){
  recentlyViewed = recentlyViewed.filter(x=>x!==id);
  recentlyViewed.unshift(id);
  recentlyViewed = recentlyViewed.slice(0,4);
}

function renderMiniGrid(products){
  return `<div class="mini-grid">
    ${products.map(p=>`
      <div class="mini-card" data-goto="${p.id}">
        <div class="mini-media"><img src="${p.images[0]}" alt="${p.name}"></div>
        <div class="mini-name">${p.name}</div>
        <div class="mini-price">R${p.price.toLocaleString()}</div>
      </div>
    `).join('')}
  </div>`;
}

function attachMiniGridEvents(container){
  container.querySelectorAll('[data-goto]').forEach(card=>{
    card.addEventListener('click', ()=> navigate('/product/' + card.dataset.goto));
  });
}

/* ---------------- CART DRAWER ---------------- */
function openCart(){
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('cartDrawer').classList.add('open');
  renderCart();
}
function closeCart(){
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
}
function renderCart(){
  const body = document.getElementById('cartBody');
  const footer = document.getElementById('cartFooter');
  if(bag.length===0){
    body.innerHTML = `<div class="cart-empty">Your bag is empty.<br><br><a href="/shop" class="link-underline" data-link onclick="closeCart()">Continue Shopping</a></div>`;
    footer.innerHTML = '';
    return;
  }
  const grouped = [];
  bag.forEach(item=>{
    const existing = grouped.find(g=>g.id===item.id && g.size===item.size);
    if(existing) existing.qty++;
    else grouped.push({id:item.id, size:item.size, qty:1});
  });
  let subtotal = 0;
  body.innerHTML = grouped.map((g,idx)=>{
    const p = PRODUCTS.find(x=>x.id===g.id);
    subtotal += p.price * g.qty;
    return `
    <div class="cart-item">
      <img src="${p.images[0]}" alt="${p.name}">
      <div class="cart-item-info">
        <div class="cart-item-name">${p.name}</div>
        <div class="cart-item-meta">${g.size ? 'Size ' + g.size : 'One Size'} &middot; R${p.price.toLocaleString()}</div>
        <div class="cart-item-row">
          <div class="qty-stepper">
            <button data-qty-down="${idx}">−</button>
            <span>${g.qty}</span>
            <button data-qty-up="${idx}">+</button>
          </div>
          <button class="cart-remove" data-remove="${idx}">Remove</button>
        </div>
      </div>
    </div>`;
  }).join('');
  footer.innerHTML = `
    <div class="cart-subtotal"><span>Subtotal</span><strong>R${subtotal.toLocaleString()}</strong></div>
    <button class="btn-checkout" id="checkoutBtn">Checkout</button>
  `;
  body.querySelectorAll('[data-qty-up]').forEach(b=>b.addEventListener('click', ()=>{
    const g = grouped[b.dataset.qtyUp];
    bag.push({id:g.id, size:g.size});
    updateBagCount(); renderCart();
  }));
  body.querySelectorAll('[data-qty-down]').forEach(b=>b.addEventListener('click', ()=>{
    const g = grouped[b.dataset.qtyDown];
    const i = bag.findIndex(x=>x.id===g.id && x.size===g.size);
    if(i>-1) bag.splice(i,1);
    updateBagCount(); renderCart();
  }));
  body.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click', ()=>{
    const g = grouped[b.dataset.remove];
    bag = bag.filter(x=>!(x.id===g.id && x.size===g.size));
    updateBagCount(); renderCart();
  }));
  const checkoutBtn = document.getElementById('checkoutBtn');
  if(checkoutBtn) checkoutBtn.addEventListener('click', ()=>{
    showToast('This is a demo — checkout is not yet connected.');
  });
}
function updateBagCount(){
  const countEl = document.getElementById('bagCount');
  countEl.textContent = bag.length;
  countEl.classList.remove('pulse');
  void countEl.offsetWidth;
  countEl.classList.add('pulse');
}

/* ---------------- QUICK VIEW ---------------- */
function openQuickView(id){
  quickViewId = id;
  const overlay = document.getElementById('qvOverlay');
  const p = PRODUCTS.find(x=>x.id===id);
  overlay.innerHTML = `
    <div class="qv-modal">
      <button class="qv-close" id="qvCloseBtn">&times;</button>
      <div class="qv-img"><img src="${p.images[0]}" alt="${p.name}"></div>
      <div class="qv-info">
        <div class="pdp-brand">Mdantso Nyana</div>
        <div class="pdp-name">${p.name}</div>
        <div class="rating-row">${renderStars(p.rating)}<span class="rating-count">${p.reviewCount} Reviews</span></div>
        <div class="pdp-price">R${p.price.toLocaleString()}</div>
        <p style="font-size:13.5px; line-height:1.7; color:var(--onyx-soft); margin-bottom:24px;">${p.description}</p>
        <a href="/product/${p.id}" class="link-underline" data-link id="qvFullDetails">View Full Details</a>
      </div>
    </div>
  `;
  overlay.classList.add('open');
  document.getElementById('qvCloseBtn').addEventListener('click', closeQuickView);
  document.getElementById('qvFullDetails').addEventListener('click', closeQuickView);
}
function closeQuickView(){
  document.getElementById('qvOverlay').classList.remove('open');
}

/* ---------------- ROUTER ---------------- */
function navigate(path, opts={}){
  if(!opts.silent) history.pushState({}, '', path);
  render();
}
document.body.addEventListener('click', (e)=>{
  const a = e.target.closest('[data-link]');
  if(!a) return;
  const href = a.getAttribute('href');
  if(href.startsWith('/')){
    e.preventDefault();
    if(href.startsWith('/#')){
      navigate('/', {silent:false});
      setTimeout(()=>{
        const id = href.split('#')[1];
        const el = document.getElementById(id);
        if(el) el.scrollIntoView({behavior:'smooth'});
      }, 60);
      return;
    }
    navigate(href);
  }
});
window.addEventListener('popstate', render);

function currentRoute(){
  const path = window.location.pathname;
  if(path === '/' || path === '') return {name:'home'};
  if(path === '/shop') return {name:'shop'};
  const m = path.match(/^\/product\/(.+)$/);
  if(m) return {name:'product', id:decodeURIComponent(m[1])};
  return {name:'home'};
}

/* ---------------- RENDER: HOME ---------------- */
function renderHome(){
  return `
  <div class="hero">
    <div class="hero-content">
      <span class="hero-eyebrow">The Autumn / Winter Edit</span>
      <h1>Cut for stillness, worn in motion.</h1>
      <a href="/shop" class="btn-explore" data-link>Explore the Collection</a>
    </div>
  </div>

  <section id="story">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Editorial</span>
        <h2>Three Ways to Wear the Season</h2>
        <p>Considered tees and tailored trousers, photographed against a single grey backdrop — the way they'll live in your wardrobe.</p>
      </div>
      <div class="editorial-grid">
        ${PRODUCTS.slice(0,3).map(p=>`
          <a href="/product/${p.id}" class="editorial-card" data-link>
            <img src="${p.images[0]}" alt="${p.name}">
            <div class="editorial-caption">
              <div class="k">${p.category}</div>
              <div class="t">${p.name}</div>
            </div>
          </a>
        `).join('')}
      </div>
    </div>
  </section>

  <section class="brand-strip" id="journal">
    <div class="container">
      <div>
        <h2>A quiet studio,<br>a deliberate hand.</h2>
        <p>Mdantso Nyana is designed in small runs, each piece finished by hand and released without noise. We work in wool, silk, and restraint — building a wardrobe meant to outlast its season, not chase it.</p>
        <a href="/shop" class="link-underline" data-link>Read Our Story</a>
      </div>
      <div class="imgwrap">
        <img src="Assets/4.jpg?q=80&w=900&auto=format&fit=crop" alt="Studio">
      </div>
    </div>
  </section>
  `;
}

/* ---------------- RENDER: SHOP ---------------- */
let activeFilter = 'All';
let activeSort = 'featured';

function renderShop(){
  const cats = ['All', ...new Set(PRODUCTS.map(p=>p.category))];
  let items = activeFilter==='All' ? [...PRODUCTS] : PRODUCTS.filter(p=>p.category===activeFilter);
  if(searchQuery.trim()){
    const q = searchQuery.trim().toLowerCase();
    items = items.filter(p=> p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }
  items = items.filter(p=> p.price <= maxPrice);
  if(activeSort==='price-asc') items.sort((a,b)=>a.price-b.price);
  if(activeSort==='price-desc') items.sort((a,b)=>b.price-a.price);
  if(activeSort==='name') items.sort((a,b)=>a.name.localeCompare(b.name));

  return `
  <div class="container" style="padding-top:56px;">
    <div class="breadcrumb"><a href="/" data-link>Home</a> &nbsp;/&nbsp; Shop</div>
    <div class="shop-header">
      <div class="shop-title">The Full Collection</div>
      <div class="shop-controls">
        <span style="font-size:12px; color:var(--onyx-soft); letter-spacing:0.06em; text-transform:uppercase;">${items.length} Pieces</span>
        <select class="ctrl-select" id="sortSelect">
          <option value="featured" ${activeSort==='featured'?'selected':''}>Sort: Featured</option>
          <option value="price-asc" ${activeSort==='price-asc'?'selected':''}>Price: Low to High</option>
          <option value="price-desc" ${activeSort==='price-desc'?'selected':''}>Price: High to Low</option>
          <option value="name" ${activeSort==='name'?'selected':''}>Name: A–Z</option>
        </select>
      </div>
    </div>
    <div class="search-row">
      <input type="text" class="search-input" id="searchInput" placeholder="Search the collection…" value="${searchQuery}">
      <div class="price-filter">
        <span>Up to R${maxPrice.toLocaleString()}</span>
        <input type="range" id="priceRange" min="400" max="${PRICE_CEILING}" step="10" value="${maxPrice}">
      </div>
    </div>
    <div class="filter-bar">
      ${cats.map(c=>`<button class="chip ${c===activeFilter?'active':''}" data-filter="${c}">${c}</button>`).join('')}
    </div>
    ${items.length === 0 ? `<div class="no-results">No pieces match your search. Try widening the price range or clearing filters.</div>` : `
    <div class="product-grid">
      ${items.map(p=>`
        <div class="product-card" data-goto="${p.id}">
          <div class="product-media">
            <img src="${p.images[0]}" alt="${p.name}">
            <button class="wish-btn ${wishlist.has(p.id)?'active':''}" data-wish="${p.id}" aria-label="Save">
              <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.9-10-9.2C.4 8.6 2 5 5.6 5c2 0 3.4 1 4.4 2.5C11 6 12.4 5 14.4 5 18 5 19.6 8.6 22 11.8 19.5 16.1 12 21 12 21z"/></svg>
            </button>
            <button class="quick-add" data-quickview="${p.id}">Quick View</button>
          </div>
          <div class="product-name">${p.name}</div>
          <div class="product-price">R${p.price.toLocaleString()}</div>
          <div class="rating-row" style="margin:6px 0 0;">${renderStars(p.rating)}<span class="rating-count" style="text-decoration:none;">(${p.reviewCount})</span></div>
        </div>
      `).join('')}
    </div>
    `}
  </div>

  <section class="faq-section">
    <div class="container">
      <div class="section-head">
        <span class="section-eyebrow">Client Care</span>
        <h2>A Few Questions, Answered</h2>
      </div>
      <div class="faq-list">
        ${FAQS.map((f,i)=>`
          <div class="acc-item ${openFaq===i?'open':''}" data-faq="${i}">
            <button class="acc-head">${f.q} <span class="plus">+</span></button>
            <div class="acc-body" style="max-height:${openFaq===i?'240px':'0'};"><p>${f.a}</p></div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <section class="newsletter-section">
    <div class="container">
      <div class="section-head" style="margin-bottom:36px;">
        <span class="section-eyebrow">Stay Close</span>
        <h2>Join the Mailing List</h2>
        <p>Early access to new small runs and studio notes. No noise.</p>
      </div>
      <form class="newsletter-form" id="newsletterForm">
        <input type="email" placeholder="Your email address" required id="newsletterEmail">
        <button type="submit">Subscribe</button>
      </form>
      <div class="newsletter-msg" id="newsletterMsg"></div>
    </div>
  </section>

  <div style="height:60px"></div>
  `;
}

/* ---------------- RENDER: PDP ---------------- */
let selectedSize = null;
let activeImgIdx = 0;
let openAcc = 'description';

function renderProduct(id){
  const p = PRODUCTS.find(x=>x.id===id) || PRODUCTS[0];
  const sections = [
    {key:'description', label:'Description', body:p.description},
    {key:'sizing', label:'Sizing & Fit', body:p.sizing},
    {key:'sustainability', label:'Sustainability & Origin', body:p.sustainability}
  ];
  return `
  <div class="container" style="padding-top:56px;">
    <div class="breadcrumb"><a href="/" data-link>Home</a> &nbsp;/&nbsp; <a href="/shop" data-link>Shop</a> &nbsp;/&nbsp; ${p.name}</div>
    <div class="pdp">
      <div class="pdp-thumbs">
        ${p.images.map((img,i)=>`
          <div class="pdp-thumb ${i===activeImgIdx?'active':''}" data-thumb="${i}">
            <img src="${img}" alt="${p.name} ${i+1}">
          </div>
        `).join('')}
      </div>
      <div class="pdp-main"><img src="${p.images[activeImgIdx]}" alt="${p.name}" id="pdpMainImg"></div>
      <div class="pdp-info">
        <div class="pdp-brand">Mdantso Nyana</div>
        <div class="pdp-name">${p.name}</div>
        <div class="pdp-price">R${p.price.toLocaleString()}</div>
        <div class="pdp-label">Size</div>
        <div class="size-row">
          ${SIZES.map(s=>`<button class="size-pill ${s===selectedSize?'active':''}" data-size="${s}">${s}</button>`).join('')}
        </div>
        <button class="btn-add-to-bag" id="addToBagBtn">Add to Bag</button>
        <div class="accordion">
          ${sections.map(s=>`
            <div class="acc-item ${s.key===openAcc?'open':''}" data-acc="${s.key}">
              <button class="acc-head">${s.label} <span class="plus">+</span></button>
              <div class="acc-body"><p>${s.body}</p></div>
            </div>
          `).join('')}
        </div>
        <div class="photo-note">Consistent photography background tone (soft grey or natural lighting) mandated across all products for a professional, gallery-quality look.</div>
      </div>
    </div>
  </div>
  <div style="height:100px"></div>
  `;
}

/* ---------------- MAIN RENDER ---------------- */
function render(){
  const route = currentRoute();
  const app = document.getElementById('app');
  const nav = document.getElementById('siteNav');

  if(route.name === 'home'){
    app.innerHTML = `<div class="page" style="padding-top:0;">${renderHome()}</div>`;
    nav.classList.add('on-dark');
  } else if(route.name === 'shop'){
    activeFilter = activeFilter || 'All';
    app.innerHTML = `<div class="page">${renderShop()}</div>`;
    nav.classList.remove('on-dark');
    nav.classList.add('solid');
    attachShopEvents();
  } else if(route.name === 'product'){
    selectedSize = null; activeImgIdx = 0; openAcc = 'description';
    app.innerHTML = `<div class="page">${renderProduct(route.id)}</div>`;
    nav.classList.remove('on-dark');
    nav.classList.add('solid');
    attachPdpEvents(route.id);
  }
  window.scrollTo({top:0});
  updateNavScrollState();
}

function rerenderShop(){
  document.getElementById('app').innerHTML = `<div class="page">${renderShop()}</div>`;
  attachShopEvents();
}

function attachShopEvents(){
  document.querySelectorAll('[data-filter]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      activeFilter = btn.dataset.filter;
      rerenderShop();
    });
  });
  const sortSelect = document.getElementById('sortSelect');
  if(sortSelect){
    sortSelect.addEventListener('change', (e)=>{
      activeSort = e.target.value;
      rerenderShop();
    });
  }
  document.querySelectorAll('[data-goto]').forEach(card=>{
    card.addEventListener('click', (e)=>{
      if(e.target.closest('[data-quickadd]') || e.target.closest('[data-quickview]') || e.target.closest('[data-wish]')) return;
      navigate('/product/' + card.dataset.goto);
    });
  });
  document.querySelectorAll('[data-quickadd]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.stopPropagation();
      addToBag(btn.dataset.quickadd, null);
    });
  });
  document.querySelectorAll('[data-quickview]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.stopPropagation();
      openQuickView(btn.dataset.quickview);
    });
  });
  document.querySelectorAll('[data-wish]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.stopPropagation();
      toggleWishlist(btn.dataset.wish, btn);
    });
  });

  const searchInput = document.getElementById('searchInput');
  if(searchInput){
    searchInput.addEventListener('input', (e)=>{
      searchQuery = e.target.value;
      const cursor = e.target.selectionStart;
      rerenderShop();
      const freshInput = document.getElementById('searchInput');
      if(freshInput){
        freshInput.focus();
        freshInput.setSelectionRange(cursor, cursor);
      }
    });
  }

  const priceRange = document.getElementById('priceRange');
  if(priceRange){
    priceRange.addEventListener('input', (e)=>{
      maxPrice = parseInt(e.target.value, 10);
      rerenderShop();
      const freshRange = document.getElementById('priceRange');
      if(freshRange) freshRange.focus();
    });
  }

  document.querySelectorAll('[data-faq]').forEach(item=>{
    item.querySelector('.acc-head').addEventListener('click', ()=>{
      const i = parseInt(item.dataset.faq, 10);
      openFaq = (openFaq===i) ? null : i;
      rerenderShop();
    });
  });

  const newsletterForm = document.getElementById('newsletterForm');
  if(newsletterForm){
    newsletterForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const msg = document.getElementById('newsletterMsg');
      if(emailInput && emailInput.value.trim()){
        msg.textContent = 'Thank you — you\u2019re on the list.';
        newsletterForm.reset();
      }
    });
  }
}

function attachPdpEvents(id){
  document.querySelectorAll('[data-thumb]').forEach(t=>{
    t.addEventListener('click', ()=>{
      activeImgIdx = parseInt(t.dataset.thumb);
      document.getElementById('app').innerHTML = `<div class="page">${renderProduct(id)}</div>`;
      attachPdpEvents(id);
    });
  });
  document.querySelectorAll('[data-size]').forEach(s=>{
    s.addEventListener('click', ()=>{
      selectedSize = s.dataset.size;
      document.querySelectorAll('.size-pill').forEach(el=>el.classList.remove('active'));
      s.classList.add('active');
    });
  });
  document.querySelectorAll('[data-acc]').forEach(item=>{
    item.querySelector('.acc-head').addEventListener('click', ()=>{
      const key = item.dataset.acc;
      openAcc = (openAcc===key) ? null : key;
      document.querySelectorAll('.acc-item').forEach(el=>{
        el.classList.toggle('open', el.dataset.acc===openAcc);
      });
    });
  });
  const addBtn = document.getElementById('addToBagBtn');
  addBtn.addEventListener('click', ()=>{
    if(!selectedSize){
      addBtn.textContent = 'Select a Size';
      setTimeout(()=>{ addBtn.textContent = 'Add to Bag'; }, 1400);
      return;
    }
    addToBag(id, selectedSize);
    addBtn.classList.add('added');
    addBtn.textContent = 'Added ✓';
    setTimeout(()=>{
      addBtn.classList.remove('added');
      addBtn.textContent = 'Add to Bag';
    }, 1400);
  });
}

function addToBag(id, size){
  bag.push({id, size});
  updateBagCount();
  const p = PRODUCTS.find(x=>x.id===id);
  showToast(`${p.name}${size ? ' · Size ' + size : ''} added to bag`);
}

/* Nav background swap on scroll for homepage (transparent -> solid), always solid elsewhere */
function updateNavScrollState(){
  const nav = document.getElementById('siteNav');
  const route = currentRoute();
  if(route.name !== 'home'){ nav.classList.add('solid'); return; }
  const onScroll = ()=>{
    if(window.scrollY > 60){
      nav.classList.add('solid');
      nav.classList.remove('on-dark');
    } else {
      nav.classList.remove('solid');
      nav.classList.add('on-dark');
    }
  };
  window.removeEventListener('scroll', window.__navScroll);
  window.__navScroll = onScroll;
  window.addEventListener('scroll', onScroll);
  onScroll();
}

/* ---------------- GLOBAL UI WIRING ---------------- */
document.getElementById('navBagBtn').addEventListener('click', openCart);
document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
document.getElementById('cartOverlay').addEventListener('click', closeCart);
document.getElementById('qvOverlay').addEventListener('click', (e)=>{
  if(e.target.id === 'qvOverlay') closeQuickView();
});
document.getElementById('navWishBtn').addEventListener('click', ()=>{
  showToast(wishlist.size ? `${wishlist.size} saved piece${wishlist.size>1?'s':''}` : 'Nothing saved yet — tap the heart on any piece');
});
document.getElementById('navSearchBtn').addEventListener('click', ()=>{
  navigate('/shop');
  setTimeout(()=>{
    const input = document.getElementById('searchInput');
    if(input) input.focus();
  }, 80);
});
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape'){ closeCart(); closeQuickView(); }
});

/* Hamburger / mobile menu toggle */
const navHamburger = document.getElementById('navHamburger');
const mobileMenu = document.getElementById('mobileMenu');
navHamburger.addEventListener('click', ()=>{
  const isOpen = mobileMenu.classList.toggle('open');
  navHamburger.classList.toggle('open', isOpen);
  navHamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});
mobileMenu.querySelectorAll('[data-link]').forEach(link=>{
  link.addEventListener('click', ()=>{
    mobileMenu.classList.remove('open');
    navHamburger.classList.remove('open');
    navHamburger.setAttribute('aria-expanded', 'false');
  });
});
document.getElementById('mobileSearchBtn').addEventListener('click', ()=>{
  mobileMenu.classList.remove('open');
  navHamburger.classList.remove('open');
  navHamburger.setAttribute('aria-expanded', 'false');
  navigate('/shop');
  setTimeout(()=>{
    const input = document.getElementById('searchInput');
    if(input) input.focus();
  }, 80);
});
document.getElementById('mobileWishBtn').addEventListener('click', ()=>{
  showToast(wishlist.size ? `${wishlist.size} saved piece${wishlist.size>1?'s':''}` : 'Nothing saved yet — tap the heart on any piece');
});

render();
