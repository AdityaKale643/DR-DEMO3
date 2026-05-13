// ========================================
// CLINIC WEBSITE - MAIN JAVASCRIPT
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  initMobileMenu();
  initSmoothScroll();
  initFormValidation();
  initContactForm();
  setActiveNavLink();
});

// ========================================
// Mobile Menu Toggle
// ========================================
function initMobileMenu() {
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', function() {
        navLinks.classList.remove('active');
      });
    });
  }
}

// ========================================
// Smooth Scroll for Anchor Links
// ========================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
}

// ========================================
// Form Validation for Appointment Form
// ========================================
function initFormValidation() {
  const forms = document.querySelectorAll('form');

  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(this);
      const isValid = validateForm(this);

      if (isValid) {
        // Show success message
        showNotification('Form submitted successfully! We will contact you soon.', 'success');
        
        // Optional: Send data to a backend (if you have one)
        // sendFormData(formData);

        // Reset form
        this.reset();

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

// ========================================
// Form Validation Helper
// ========================================
function validateForm(form) {
  let isValid = true;
  const inputs = form.querySelectorAll('input, textarea, select');

  inputs.forEach(input => {
    const value = input.value.trim();

    // Remove previous error styling
    input.classList.remove('error');

    // Validate based on type
    if (input.type === 'email') {
      if (!validateEmail(value)) {
        input.classList.add('error');
        isValid = false;
      }
    } else if (input.type === 'tel') {
      if (!validatePhone(value)) {
        input.classList.add('error');
        isValid = false;
      }
    } else if (input.required && value === '') {
      input.classList.add('error');
      isValid = false;
    }
  });

  return isValid;
}

// ========================================
// Email Validation
// ========================================
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ========================================
// Phone Validation (Indian format)
// ========================================
function validatePhone(phone) {
  const phoneRegex = /^[6-9]\d{9}$/; // Indian phone numbers
  return phoneRegex.test(phone.replace(/\D/g, ''));
}

// ========================================
// Contact Form Handler
// ========================================
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Get form values
      const name = document.getElementById('name')?.value || '';
      const email = document.getElementById('email')?.value || '';
      const phone = document.getElementById('phone')?.value || '';
      const message = document.getElementById('message')?.value || '';

      // Validate
      if (validateForm(this)) {
        // Show success
        showNotification('Thank you for your inquiry! We will get back to you soon.', 'success');

        // Reset form
        this.reset();

        // In production, you would send this to a backend API
        // Example: POST to /api/contact
      } else {
        showNotification('Please fill all fields correctly.', 'error');
      }
    });
  }
}

// ========================================
// Notification System
// ========================================
function showNotification(message, type = 'info') {
  // Remove existing notification
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      ${message}
      <button class="notification-close">&times;</button>
    </div>
  `;

  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background-color: ${type === 'success' ? '#28a745' : '#dc3545'};
    color: white;
    padding: 15px 20px;
    border-radius: 5px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 1000;
    animation: slideIn 0.3s ease-out;
    max-width: 400px;
  `;

  // Add close button functionality
  document.body.appendChild(notification);
  
  notification.querySelector('.notification-close').addEventListener('click', function() {
    notification.remove();
  });

  // Auto-remove after 5 seconds
  setTimeout(function() {
    notification.remove();
  }, 5000);
}

// ========================================
// Set Active Navigation Link
// ========================================
function setActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-links a');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ========================================
// WhatsApp Chat Function
// ========================================
function openWhatsApp() {
  const phoneNumber = '919876543210'; // Replace with clinic's WhatsApp number
  const message = 'Hello! I would like to know more about your services.';
  const encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
}

// ========================================
// Click to Call Function
// ========================================
function callClinic() {
  const phoneNumber = '02115552500'; // Replace with clinic's phone number
  window.location.href = `tel:${phoneNumber}`;
}

// ========================================
// Appointment Form Specific Handler
// ========================================
function submitAppointment(event) {
  event.preventDefault();

  const form = event.target;
  
  if (validateForm(form)) {
    // Get appointment data
    const name = form.querySelector('[name="name"]')?.value || '';
    const email = form.querySelector('[name="email"]')?.value || '';
    const phone = form.querySelector('[name="phone"]')?.value || '';
    const date = form.querySelector('[name="appointment_date"]')?.value || '';
    const service = form.querySelector('[name="service"]')?.value || '';

    // Create WhatsApp message
    const whatsappMessage = `Hello! I would like to book an appointment.\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nDate: ${date}\nService: ${service}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Show success and offer options
    showNotification('Appointment request submitted! You can also message us on WhatsApp.', 'success');
    
    // Reset form
    form.reset();

    // Optional: Auto-open WhatsApp
    // window.open(`https://wa.me/919876543210?text=${encodedMessage}`, '_blank');
  } else {
    showNotification('Please fill all fields correctly.', 'error');
  }
}

// ========================================
// Lazy Loading Images (Optional)
// ========================================
function initLazyLoading() {
  const images = document.querySelectorAll('img[loading="lazy"]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('loading');
          observer.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
}

// ========================================
// Animation on Scroll (Optional)
// ========================================
function initScrollAnimation() {
  const elements = document.querySelectorAll('.card, .blog-card, .service-card, .testimonial');
  
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    elements.forEach(el => observer.observe(el));
  }
}

// ========================================
// Initialize Scroll Animations on Page Load
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  initLazyLoading();
  initScrollAnimation();
});

// ========================================
// Helper: Get URL parameter
// ========================================
function getUrlParameter(name) {
  name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
  const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
  const results = regex.exec(location.search);
  return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// ========================================
// Analytics placeholder (for Google Analytics)
// ========================================
function trackEvent(eventName, eventData = {}) {
  // This would be connected to Google Analytics
  if (typeof gtag !== 'undefined') {
    gtag('event', eventName, eventData);
  }
}
