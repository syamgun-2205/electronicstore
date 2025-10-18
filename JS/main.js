
// Mobile menu toggle
document.getElementById('menu-btn').addEventListener('click', function() {
  const mobileMenu = document.getElementById('mobile-menu');
  mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking on links
document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.add('hidden');
  });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add fade-in animation to sections when they come into view
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});

// Product card interaction
document.querySelectorAll('#produk .grid > div').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-8px)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
});

// Add to cart functionality (placeholder)
document.querySelectorAll('button').forEach(button => {
  if (button.textContent.includes('Beli Sekarang')) {
    button.addEventListener('click', function() {
      const productName = this.closest('div').querySelector('h4').textContent;
      alert(`Terima kasih! Produk "${productName}" telah ditambahkan ke keranjang.`);
    });
  }
});

// WhatsApp button animation
const waButton = document.querySelector('a[href*="wa.me"]');
setInterval(() => {
  waButton.classList.toggle('animate-bounce');
}, 2000);