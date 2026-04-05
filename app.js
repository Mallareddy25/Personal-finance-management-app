document.addEventListener('DOMContentLoaded', () => {
  
  // Navigation Logic
  const navTriggers = document.querySelectorAll('.nav-trigger');
  
  navTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = trigger.getAttribute('data-target');
      navigateTo(targetId);
    });
  });

  function navigateTo(targetId) {
    const currentActive = document.querySelector('.screen.active');
    const targetScreen = document.getElementById(targetId);
    
    if (currentActive && targetScreen && currentActive !== targetScreen) {
      currentActive.classList.remove('active');
      
      // Small timeout to allow transition to start before changing active state
      setTimeout(() => {
        targetScreen.classList.add('active');
      }, 50);
    }
  }

  // Splash Screen Timeout
  setTimeout(() => {
    navigateTo('ob-1');
  }, 2000); // 2 seconds splash screen

  // Toggle Password Visibility
  const togglePasswords = document.querySelectorAll('.toggle-password');
  togglePasswords.forEach(icon => {
    icon.addEventListener('click', () => {
      const input = icon.previousElementSibling;
      if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('bx-show');
        icon.classList.add('bx-hide');
      } else {
        input.type = 'password';
        icon.classList.remove('bx-hide');
        icon.classList.add('bx-show');
      }
    });
  });

  // Category Selection
  const categoryPills = document.querySelectorAll('.category-pill');
  categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelector('.category-pill.active')?.classList.remove('active');
      pill.classList.add('active');
    });
  });

  // Handle Bottom Nav highlighting
  // Note: Not strictly needed since each screen has its own bottom nav in this markup, 
  // but if it were shared, this would be the logic.
});
