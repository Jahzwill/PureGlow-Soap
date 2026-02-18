// Data for dynamic content
const products = [
  { name: 'Lavender Dream', img: 'lavender-soap.webp', price: '$8.99', desc: 'Relaxing lavender soap' },
  { name: 'Oatmeal Glow', img: 'oatmeal-soap.webp', price: '$7.99', desc: 'Exfoliating oatmeal bar' },
  // Add 4-6 more...
];

const testimonials = [
  { quote: 'Best soap ever! Silky smooth skin.', author: 'Jane D.' },
  { quote: 'Natural and luxurious.', author: 'John S.' },
  // Add more...
];

const processSteps = [
  { title: 'Ingredients', desc: 'Select organic oils', side: 'left' },
  // Add 4 steps: Mix, Pour, Cure, Package
];

// Dark Mode Toggle
const darkToggle = document.querySelector('.dark-toggle');
const body = document.body;
darkToggle.addEventListener('click', () => {
  body.dataset.theme = body.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', body.dataset.theme);
});

if (localStorage.getItem('theme') === 'dark') {
  body.dataset.theme = 'dark';
}

// Populate Products
const productsGrid = document.querySelector('.products-grid');
products.forEach(product => {
  const card = document.createElement('div');
  card.className = 'product-card reveal';
  card.innerHTML = `
    <img src="${product.img}" alt="${product.name}" loading="lazy">
    <div class="p-4">
      <h3>${product.name}</h3>
      <p>${product.desc}</p>
      <span class="price">${product.price}</span>
    </div>
  `;
  productsGrid.appendChild(card);
});

// Populate Timeline
const timeline = document.querySelector('.timeline');
processSteps.forEach((step, i) => {
  const item = document.createElement('div');
  item.className = `timeline-item reveal`;
  item.innerHTML = `
    <div>${step.desc}</div>
    <div class="step-header">${step.title}</div>
  `;
  timeline.appendChild(item);
});

// Populate Slider
const slider = document.getElementById('slider');
testimonials.forEach(test => {
  const slide = document.createElement('div');
  slide.className = 'slide';
  slide.innerHTML = `<blockquote>${test.quote}</blockquote>[Source](cite://- ${test.author})`;
  slider.appendChild(slide);
});

// Slider Functionality
let currentSlide = 0;
const sliderPrev = document.querySelector('.slider-prev');
const sliderNext = document.querySelector('.slider-next');

function updateSlider() {
  slider.style.transform = `translateX(-${currentSlide * 100}%)`;
}
sliderNext.addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % testimonials.length;
  updateSlider();
});
sliderPrev.addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + testimonials.length) % testimonials.length;
  updateSlider();
});
setInterval(() => {
  currentSlide = (currentSlide + 1) % testimonials.length;
  updateSlider();
}, 5000);

// Scroll Animations with IntersectionObserver
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
});

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector(anchor.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

// Contact Form Validation & Submit
const form = document.getElementById('contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (form.checkValidity()) {
    // Simulate API call
    alert('Thank you! Message sent. (In production, use Fetch to backend)');
    form.reset();
  } else {
    form.reportValidity();
  }
});

// Parallax for Hero Image (optional)
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroBg = document.querySelector('.hero-bg');
  heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
});
