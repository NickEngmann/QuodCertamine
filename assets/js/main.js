// Mobile navigation toggle
(function() {
    'use strict';
    
    // Toggle mobile menu
    function toggleMobileMenu() {
        var nav = document.querySelector('.main-nav');
        if (nav) {
            nav.classList.toggle('menu-open');
        }
    }
    
    // Add mobile toggle button if needed
    var nav = document.querySelector('.main-nav');
    if (nav && !document.querySelector('.menu-toggle')) {
        var toggle = document.createElement('button');
        toggle.className = 'menu-toggle';
        toggle.setAttribute('aria-label', 'Toggle navigation menu');
        toggle.innerHTML = '☰';
        toggle.addEventListener('click', toggleMobileMenu);
        
        var navContainer = nav.parentElement;
        if (navContainer) {
            navContainer.insertBefore(toggle, nav);
        }
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        var nav = document.querySelector('.main-nav');
        var toggle = document.querySelector('.menu-toggle');
        
        if (nav && toggle && !nav.contains(e.target) && !toggle.contains(e.target) && nav.classList.contains('menu-open')) {
            nav.classList.remove('menu-open');
        }
    });
})();
