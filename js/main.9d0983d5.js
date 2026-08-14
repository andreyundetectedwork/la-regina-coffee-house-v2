document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const burgerBtn = document.getElementById('burger-btn');
  const navMenu = document.getElementById('nav-menu');

  if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      burgerBtn.classList.toggle('active');
    });

    // Close menu on link click
    document.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        burgerBtn.classList.remove('active');
      });
    });
  }

  // Menu Category Filtering
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuBlocks = document.querySelectorAll('.menu-block');

  if (menuTabs.length > 0 && menuBlocks.length > 0) {
    menuTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Active class on tabs
        menuTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const category = tab.getAttribute('data-category');

        menuBlocks.forEach(block => {
          if (category === 'all') {
            block.style.display = 'block';
          } else {
            const blockCat = block.getAttribute('data-cat');
            if (blockCat === category) {
              block.style.display = 'block';
            } else {
              block.style.display = 'none';
            }
          }
        });
      });
    });
  }

  // Header background state on scroll
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
    } else {
      header.style.boxShadow = 'none';
    }
  });
});