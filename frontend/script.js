// Great Learning AI Course Finder Interactive Logic

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Initialize Lucide Icons
  lucide.createIcons();

  // 2. Setup Intersection Observer for Scroll Animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      // Add 'visible' class when element comes into view
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  // Observe all elements with the .reveal-on-scroll class, plus elements already loaded with .fade-in
  document.querySelectorAll('.reveal-on-scroll, .fade-in:not(.reveal-on-scroll)').forEach(el => {
    // For immediate hero elements, trigger quickly. For scroll elements, wait.
    if (!el.classList.contains('reveal-on-scroll')) {
      setTimeout(() => el.classList.add('visible'), 100);
    } else {
      observer.observe(el);
    }
  });

  // 3. Modal Logic
  const modal = document.getElementById('leadModal');
  const triggerBtns = document.querySelectorAll('.trigger-modal');
  const closeBtn = document.getElementById('closeModal');
  const leadForm = document.getElementById('leadForm');

  const openModal = () => {
    modal.classList.add('active');
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  triggerBtns.forEach(btn => btn.addEventListener('click', openModal));
  
  closeBtn.addEventListener('click', closeModal);
  
  // Close on outside click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // 4. Form Submit Mock Logic
  leadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // In production, this would write to CRM. For prototype, we simulate loading state.
    const submitBtn = leadForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i data-lucide="loader-2" class="spin"></i> Connecting...';
    lucide.createIcons();
    submitBtn.style.opacity = '0.8';
    submitBtn.disabled = true;

    // Simulate API delay
    setTimeout(() => {
      alert("Lead Captured! The Q&A Flow would begin now (Act III).");
      closeModal();
      
      // Reset button
      submitBtn.innerHTML = originalText;
      lucide.createIcons();
      submitBtn.style.opacity = '1';
      submitBtn.disabled = false;
      leadForm.reset();
    }, 1500);
  });

});
