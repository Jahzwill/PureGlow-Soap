// Testimonial Data (soap-themed)
const testimonials = [
  {
    quote: "PureGlow soaps transformed my dry skin into silky bliss! Natural lavender scent lasts all day.",
    author: "Jane Doe",
    role: "Mom of 3",
    avatar: "https://images.pexels.com/photos/3890561/pexels-photo-3890561.jpeg", // Placeholder
    stars: "★★★★★"
  },
  {
    quote: "Best organic oatmeal scrub—gentle exfoliation without irritation. Eco-friendly packaging too!",
    author: "Mike Chen",
    role: "Fitness Coach",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&round",
    stars: "★★★★★"
  },
  {
    quote: "Charcoal detox bar cleared my acne-prone skin. Smells divine with tea tree oil!",
    author: "Sarah Lee",
    role: "Skincare Enthusiast",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&fit=crop&round",
    stars: "★★★★★"
  },
  // Add more for loop...
  {
    quote: "Rosehip soap hydrates deeply—perfect for winter. Sustainable and luxurious.",
    author: "Tom Rivera",
    role: "Eco Warrior",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&round",
    stars: "★★★★★"
  }
];

const slider = document.getElementById('slider');
const dotsContainer = document.getElementById('dots');
let currentSlide = 0;
let autoSlideInterval;
const totalSlides = testimonials.length;

// Populate Slides
testimonials.forEach((testimonial, index) => {
  const slide = document.createElement('div');
  slide.className = 'slide';
  slide.setAttribute('aria-label', `Testimonial ${index + 1}`);
  slide.innerHTML = `
    <blockquote class="quote">${testimonial.quote}</blockquote>
    <div class="author-info">
      <img src="${testimonial.avatar}" alt="${testimonial.author} avatar" class="avatar" loading="lazy">
      <div>
        <div class="author-name">${testimonial.author}</div>
        <div class="author-role">${testimonial.role}</div>
        <div class="stars" aria-label="${testimonial.stars.split('').length} stars">${testimonial.stars}</div>
      </div>
    </div>
  `;
  slider.appendChild(slide);

  // Dots
  const dot = document.createElement('button');
  dot.className = 'dot';
  dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
  dot.addEventListener('click', () => goToSlide(index));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

// Slider Functions
function updateSlider() {
  slider.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
}

function goToSlide(slideIndex) {
  currentSlide = slideIndex;
  updateSlider();
  resetAutoSlide();
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateSlider();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateSlider();
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(nextSlide, 5000);
}

// Event Listeners
document.querySelector('.slider-next').addEventListener('click', nextSlide);
document.querySelector('.slider-prev').addEventListener('click', prevSlide);

// Keyboard Navigation
document.querySelector('.slider-container').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') nextSlide();
  if (e.key === 'ArrowLeft') prevSlide();
});

// Touch/Swipe Support
let startX = 0;
slider.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
});
slider.addEventListener('touchend', (e) => {
  const endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) nextSlide();
  if (endX - startX > 50) prevSlide();
});

// Scroll Animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
});
observer.observe(document.querySelector('.testimonials'));

// Start Auto-Slide
resetAutoSlide();
