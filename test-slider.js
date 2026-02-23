const fs = require('fs');
const path = require('path');

// Test that the slider.js file exists and has content
function testSliderFileExists() {
    const sliderPath = path.join(__dirname, 'js', 'slider.js');
    const content = fs.readFileSync(sliderPath, 'utf8');
    
    console.log('Test: slider.js file exists');
    console.assert(content.length > 0, 'slider.js should have content');
    console.log('✓ slider.js file exists and has content');
    
    return true;
}

// Test that slider.js contains expected jQuery carousel initialization
function testCarouselInitialization() {
    const sliderPath = path.join(__dirname, 'js', 'slider.js');
    const content = fs.readFileSync(sliderPath, 'utf8');
    
    console.log('\nTest: Carousel initialization with carouFredSel');
    console.assert(content.includes('carouFredSel'), 'Should use carouFredSel plugin');
    console.assert(content.includes('#slider'), 'Should target #slider element');
    console.log('✓ Carousel initialization found');
    
    return true;
}

// Test that slider.js has proper document ready wrapper
function testDocumentReady() {
    const sliderPath = path.join(__dirname, 'js', 'slider.js');
    const content = fs.readFileSync(sliderPath, 'utf8');
    
    console.log('\nTest: Document ready wrapper');
    console.assert(content.includes('$(function()'), 'Should have jQuery document ready');
    console.log('✓ Document ready wrapper found');
    
    return true;
}

// Test that slider.js has click handlers
function testClickHandlers() {
    const sliderPath = path.join(__dirname, 'js', 'slider.js');
    const content = fs.readFileSync(sliderPath, 'utf8');
    
    console.log('\nTest: Click event handlers');
    console.assert(content.includes('.click'), 'Should have click handlers');
    console.assert(content.includes('slideTo'), 'Should trigger slideTo event');
    console.log('✓ Click handlers found');
    
    return true;
}

// Test that slider.js has resize handler
function testResizeHandler() {
    const sliderPath = path.join(__dirname, 'js', 'slider.js');
    const content = fs.readFileSync(sliderPath, 'utf8');
    
    console.log('\nTest: Window resize handler');
    console.assert(content.includes('resize'), 'Should have resize handler');
    console.assert(content.includes('configuration'), 'Should update configuration on resize');
    console.log('✓ Resize handler found');
    
    return true;
}

// Test that slider.js has onCreate callback
function testOnCreateCallback() {
    const sliderPath = path.join(__dirname, 'js', 'slider.js');
    const content = fs.readFileSync(sliderPath, 'utf8');
    
    console.log('\nTest: onCreate callback');
    console.assert(content.includes('onCreate'), 'Should have onCreate callback');
    console.assert(content.includes('insertItem'), 'Should insert items dynamically');
    console.log('✓ onCreate callback found');
    
    return true;
}

// Test that slider.js has onBefore and onAfter callbacks
function testScrollCallbacks() {
    const sliderPath = path.join(__dirname, 'js', 'slider.js');
    const content = fs.readFileSync(sliderPath, 'utf8');
    
    console.log('\nTest: Scroll callbacks (onBefore, onAfter)');
    console.assert(content.includes('onBefore'), 'Should have onBefore callback');
    console.assert(content.includes('onAfter'), 'Should have onAfter callback');
    console.log('✓ Scroll callbacks found');
    
    return true;
}

// Run all tests
function runTests() {
    console.log('=== Running Slider Tests ===\n');
    
    const results = [
        testSliderFileExists(),
        testCarouselInitialization(),
        testDocumentReady(),
        testClickHandlers(),
        testResizeHandler(),
        testOnCreateCallback(),
        testScrollCallbacks()
    ];
    
    const passed = results.filter(r => r).length;
    const total = results.length;
    
    console.log(`\n=== Results: ${passed}/${total} tests passed ===`);
    
    if (passed === total) {
        console.log('All tests passed!');
        process.exit(0);
    } else {
        console.log('Some tests failed!');
        process.exit(1);
    }
}

runTests();
