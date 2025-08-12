export function initContactForm() {
  // Contact form modal functionality
  const modal = document.getElementById('contact-modal');
  const closeModalBtn = document.getElementById('close-modal');
  const contactForm = document.getElementById('contact-form');
  
  // CTA buttons that open the modal
  const ctaButtons = [
    ...document.querySelectorAll('[data-id="hero-cta-primary"]'),
    ...document.querySelectorAll('[data-id="cta-primary"]'),
    ...document.querySelectorAll('[data-id="nav-cta"]'),
    ...document.querySelectorAll('[data-id="mobile-nav-cta"]')
  ];
  
  // Open modal
  ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    });
  });
  
  // Close modal
  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = 'auto';
  }
  
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }
  
  // Close modal when clicking outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
  
  // Close modal on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
  
  // Handle form submission
  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmission);
  }
}

function handleFormSubmission(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData.entries());
  
  // Validate required fields
  if (!data.name || !data.email || !data.message) {
    showNotification('Please fill in all required fields', 'error');
    return;
  }
  
  // Validate email format
  if (!isValidEmail(data.email)) {
    showNotification('Please enter a valid email address', 'error');
    return;
  }
  
  // Show loading state
  const submitBtn = e.target.querySelector('[data-id="submit-button"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;
  
  // Simulate form submission (replace with actual API call)
  setTimeout(() => {
    // Reset form
    e.target.reset();
    
    // Close modal
    const modal = document.getElementById('contact-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = 'auto';
    
    // Show success notification
    showNotification('Thank you! We\'ll be in touch within 24 hours.', 'success');
    
    // Reset button
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    
    // In a real application, you would send this data to your backend
    console.log('Form submission data:', data);
  }, 2000);
}

function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `fixed top-4 right-4 z-[60] p-4 rounded-lg shadow-lg transform transition-all duration-300 translate-x-full`;
  
  if (type === 'success') {
    notification.className += ' bg-green-500 text-white';
  } else if (type === 'error') {
    notification.className += ' bg-red-500 text-white';
  } else {
    notification.className += ' bg-blue-500 text-white';
  }
  
  notification.innerHTML = `
    <div class="flex items-center space-x-3">
      <div class="flex-shrink-0">
        ${type === 'success' ? '<i data-lucide="check-circle" class="w-5 h-5"></i>' : 
          type === 'error' ? '<i data-lucide="alert-circle" class="w-5 h-5"></i>' : 
          '<i data-lucide="info" class="w-5 h-5"></i>'}
      </div>
      <p class="font-medium">${message}</p>
      <button class="flex-shrink-0 text-white/80 hover:text-white" onclick="this.parentElement.parentElement.remove()">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>
  `;
  
  document.body.appendChild(notification);
  lucide.createIcons();
  
  // Animate in
  setTimeout(() => {
    notification.classList.remove('translate-x-full');
  }, 100);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.classList.add('translate-x-full');
    setTimeout(() => {
      if (notification.parentElement) {
        notification.remove();
      }
    }, 300);
  }, 5000);
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Lead generation tracking (for analytics)
export function trackLead(source, data) {
  // In a real application, you would send this to your analytics service
  console.log('Lead generated:', {
    source,
    timestamp: new Date().toISOString(),
    data
  });
  
  // Example: Send to Google Analytics, Facebook Pixel, etc.
  if (typeof gtag !== 'undefined') {
    gtag('event', 'generate_lead', {
      'event_category': 'Lead Generation',
      'event_label': source,
      'value': 1
    });
  }
}