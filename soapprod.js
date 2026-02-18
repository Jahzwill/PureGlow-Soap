// Product Data
const products = [
  {
    id: 1,
    name: 'Lavender Dream',
    price: '$8.99',
    img: 'https://images.pexels.com/photos/29160138/pexels-photo-29160138.jpeg',
    category: 'lavender',
    desc: 'Relaxing organic lavender bar with shea butter for ultimate calm.'
  },
  {
    id: 2,
    name: 'Oatmeal Glow',
    price: '$7.99',
    img: 'https://images.pexels.com/photos/6690855/pexels-photo-6690855.jpeg',
    category: 'oatmeal',
    desc: 'Gentle exfoliating oatmeal scrub for smooth, radiant skin.'
  },
  {
    id: 3,
    name: 'Charcoal Detox',
    price: '$9.99',
    img: 'https://images.pexels.com/photos/6187542/pexels-photo-6187542.jpeg',
    category: 'charcoal',
    desc: 'Deep cleansing activated charcoal soap for oily/acne-prone skin.'
  },

    {
    id: 4,
    name: 'Handmade Soap',
    price: '$9.99',
    img: 'https://images.pexels.com/photos/6621470/pexels-photo-6621470.jpeg',
    category: 'Oatmeal',
    desc: 'Enriching and nourishing to the skin.'
  },

  {
    id: 5,
    name: 'Rosehip Hydrate',
    price: '$8.49',
    img: 'https://images.pexels.com/photos/9482088/pexels-photo-9482088.jpeg',
    category: 'lavender',
    desc: 'Nourishing rosehip oil soap for dry, sensitive skin.'
  },

   {
    id: 6,
    name: 'Rosehip Hydrate',
    price: '$8.49',
    img: 'https://images.pexels.com/photos/9482088/pexels-photo-9482088.jpeg',
    category: 'charcoal',
    desc: 'Nourishing rosehip oil soap for dry, sensitive skin.'
  },
  

  {
    id: 7,
    name: 'Tea Tree Clear',
    price: '$7.49',
    img: 'https://images.pexels.com/photos/7500307/pexels-photo-7500307.jpeg',
    category: 'oatmeal',
    desc: 'Antibacterial tea tree and charcoal detox bar.'
  },

   {
    id: 8,
    name: 'Tea Tree Clear',
    price: '$7.49',
    img: 'https://images.pexels.com/photos/10561309/pexels-photo-10561309.jpeg',
    category: 'oatmeal',
    desc: 'Antibacterial tea tree and charcoal detox bar.'
  },




  // Add 4-6 more...
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

const grid = document.querySelector('.products-grid');
const filters = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('modal');
const cartCount = document.getElementById('cart-count');

// Populate Grid
function renderProducts(filteredProducts = products) {
  grid.innerHTML = '';
  filteredProducts.forEach((product, index) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.setAttribute('role', 'gridcell');
    card.innerHTML = `
      <img src="${product.img}" alt="${product.name} soap" class="product-img" loading="lazy">
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-price">${product.price}</div>
        <div class="cta-group">
          <button class="btn btn-cart" data-id="${product.id}">Add to Cart</button>
          <button class="btn btn-wishlist ${wishlist.includes(product.id) ? 'active' : ''}" data-id="${product.id}" aria-label="Toggle wishlist">
            ♡
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);

    // Stagger animation
    setTimeout(() => card.classList.add('animate'), index * 100);
  });

  attachEventListeners();
}

// Filters
filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(f => f.classList.remove('active'));
    btn.classList.add('active');
    const category = btn.dataset.category;
    const filtered = category === 'all' ? products : products.filter(p => p.category === category);
    renderProducts(filtered);
  });
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') btn.click();
  });
});

// Event Listeners
function attachEventListeners() {
  // Card Click -> Modal
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.btn')) return;
      const id = e.currentTarget.querySelector('.btn-cart').dataset.id;
      openModal(id);
    });
  });

  // Add to Cart
  document.querySelectorAll('.btn-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      if (!cart.includes(id)) {
        cart.push(id);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        btn.textContent = 'Added!';
        setTimeout(() => btn.textContent = 'Add to Cart', 1500);
      }
    });
  });

  // Wishlist Toggle
  document.querySelectorAll('.btn-wishlist').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      const index = wishlist.indexOf(id);
      if (index > -1) {
        wishlist.splice(index, 1);
        btn.classList.remove('active');
      } else {
        wishlist.push(id);
        btn.classList.add('active');
      }
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
    });
  });
}

// Modal
function openModal(id) {
  const product = products.find(p => p.id === parseInt(id));
  document.getElementById('modal-img').src = product.img;
  document.getElementById('modal-img').alt = `${product.name} soap`;
  document.getElementById('modal-title').textContent = product.name;
  document.getElementById('modal-desc').textContent = product.desc;
  document.querySelector('.modal-price').textContent = product.price;
  document.getElementById('modal-cart').dataset.id = id;
  modal.hidden = false;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

document.querySelector('.modal-close').addEventListener('click', closeModal);
document.getElementById('modal-cart').addEventListener('click', (e) => {
  const id = parseInt(e.target.dataset.id);
  if (!cart.includes(id)) cart.push(id);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
});

function closeModal() {
  modal.classList.remove('open');
  modal.hidden = true;
  document.body.style.overflow = '';
}

modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// Escape Key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

function updateCartCount() {
  cartCount.textContent = cart.length;
}

// Scroll Animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('active');
  });
});
observer.observe(document.querySelector('.products'));

// Init
renderProducts();
updateCartCount();
