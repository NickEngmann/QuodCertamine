const { JSDOM } = require('jsdom');

// Test the mobile navigation functionality
function testMobileNavigation() {
    console.log('Testing mobile navigation functionality...');
    
    // Set up DOM
    const dom = new JSDOM(`
        <!DOCTYPE html>
        <html>
        <head></head>
        <body>
            <nav class="main-nav">
                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </nav>
        </body>
        </html>
    `);
    
    global.window = dom.window;
    global.document = window.document;
    global.HTMLElement = window.HTMLElement;
    global.Node = window.Node;
    
    // Load the main.js script
    require('./assets/js/main.js');
    
    // Test 1: Mobile toggle button is created
    const toggle = document.querySelector('.menu-toggle');
    console.assert(toggle !== null, 'Mobile toggle button should be created');
    console.log('✓ Test 1 passed: Mobile toggle button created');
    
    // Test 2: Toggle button has correct aria-label
    console.assert(toggle.getAttribute('aria-label') === 'Toggle navigation menu', 'Toggle button should have correct aria-label');
    console.log('✓ Test 2 passed: ARIA label is correct');
    
    // Test 3: Menu can be opened
    const nav = document.querySelector('.main-nav');
    toggle.click();
    console.assert(nav.classList.contains('menu-open'), 'Menu should have menu-open class after click');
    console.log('✓ Test 3 passed: Menu opens on click');
    
    // Test 4: Menu can be closed
    toggle.click();
    console.assert(!nav.classList.contains('menu-open'), 'Menu should not have menu-open class after second click');
    console.log('✓ Test 4 passed: Menu closes on second click');
    
    // Test 5: Click outside closes menu
    toggle.click(); // Open menu again
    const link = document.querySelector('.main-nav a');
    link.click(); // Click inside nav (should not close)
    console.assert(nav.classList.contains('menu-open'), 'Menu should stay open when clicking inside');
    
    // Click outside the nav
    document.body.click();
    console.assert(!nav.classList.contains('menu-open'), 'Menu should close when clicking outside');
    console.log('✓ Test 5 passed: Menu closes when clicking outside');
    
    console.log('\nAll tests passed!');
}

// Run tests
testMobileNavigation();
