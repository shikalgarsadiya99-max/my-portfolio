// 1. Highlight the current page in the Navbar
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
  if (link.getAttribute('href') === currentPath) {
    link.style.color = 'var(--accent)';
    link.style.borderBottom = '2px solid var(--accent)';
    link.style.paddingBottom = '4px';
  }
});

// 2. Smooth Fade-in Animation
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll('.card, .hero');
  
  elements.forEach((el, index) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    
    setTimeout(() => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, index * 100);
  });
});