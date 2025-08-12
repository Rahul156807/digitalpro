
export async function loadComponent(selector) {
  const element = document.querySelector(selector);
  if (!element) return;

  const source = element.getAttribute('data-source');
  if (!source) return;

  try {
    // Load local HTML file for static site
    const response = await fetch(source);
    if (!response.ok) throw new Error('Component file not found: ' + source);
    const html = await response.text();
    element.innerHTML = html;

    // Initialize component-specific functionality after loading
    if (source.includes('navbar')) {
      initNavbar();
    }
    if (source.includes('footer')) {
      initFooter();
    }
  } catch (error) {
    console.error('Error loading component:', error);
    // Optionally, hide the element or show a fallback
    element.innerHTML = '';
  }
}

function initNavbar() {
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  const navCtaButton = document.getElementById('nav-cta-button');
  const mobileNavCtaButton = document.getElementById('mobile-nav-cta-button');
  
  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      const icon = mobileMenuButton.querySelector('i');
      if (icon) {
        icon.setAttribute('data-lucide', mobileMenu.classList.contains('hidden') ? 'menu' : 'x');
        lucide.createIcons();
      }
    });
  }
  
  // Handle CTA buttons
  [navCtaButton, mobileNavCtaButton].forEach(button => {
    if (button) {
      button.addEventListener('click', () => {
        const modal = document.getElementById('contact-modal');
        if (modal) {
          modal.classList.remove('hidden');
          modal.classList.add('flex');
        }
      });
    }
  });
}

function initFooter() {
  const newsletterForm = document.querySelector('[data-id="newsletter-form"]');
  const newsletterInput = document.querySelector('[data-id="newsletter-input"]');
  const newsletterButton = document.querySelector('[data-id="newsletter-button"]');
  
  if (newsletterButton && newsletterInput) {
    newsletterButton.addEventListener('click', (e) => {
      e.preventDefault();
      const email = newsletterInput.value.trim();
      
      if (!email) {
        alert('Please enter your email address');
        return;
      }
      
      if (!isValidEmail(email)) {
        alert('Please enter a valid email address');
        return;
      }
      
      // Simulate newsletter signup
      newsletterButton.textContent = 'Subscribed!';
      newsletterButton.classList.add('bg-green-500');
      newsletterInput.value = '';
      
      setTimeout(() => {
        newsletterButton.textContent = 'Subscribe';
        newsletterButton.classList.remove('bg-green-500');
      }, 3000);
    });
  }
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}