// Test file for QuodCertamine
// This is a static website with jQuery plugins - limited testable logic

const assert = require('assert');

// Test 1: Verify slider.js has expected structure
console.log('Test 1: Checking slider.js structure...');
const fs = require('fs');
try {
    const sliderContent = fs.readFileSync('/workspace/repo/js/slider.js', 'utf8');
    assert.ok(sliderContent.includes('carouFredSel'), 'slider.js should reference carouFredSel plugin');
    assert.ok(sliderContent.includes('$(function()'), 'slider.js should have jQuery document ready');
    console.log('✓ slider.js has expected structure');
} catch (err) {
    console.error('✗ Error reading slider.js:', err.message);
    process.exit(1);
}

// Test 2: Verify index.html exists and has expected elements
console.log('Test 2: Checking index.html structure...');
try {
    const htmlContent = fs.readFileSync('/workspace/repo/index.html', 'utf8');
    assert.ok(htmlContent.includes('slider'), 'index.html should contain slider element');
    assert.ok(htmlContent.includes('carouFredSel'), 'index.html should reference carouFredSel');
    assert.ok(htmlContent.includes('formOpen'), 'index.html should have formOpen function');
    assert.ok(htmlContent.includes('showDiv'), 'index.html should have showDiv function');
    console.log('✓ index.html has expected structure');
} catch (err) {
    console.error('✗ Error reading index.html:', err.message);
    process.exit(1);
}

// Test 3: Verify jQuery is included (external dependency)
console.log('Test 3: Checking jQuery dependency...');
try {
    const htmlContent = fs.readFileSync('/workspace/repo/index.html', 'utf8');
    assert.ok(htmlContent.includes('jquery'), 'index.html should include jQuery');
    console.log('✓ jQuery dependency present');
} catch (err) {
    console.error('✗ Error checking jQuery:', err.message);
    process.exit(1);
}

console.log('\nAll tests passed!');
console.log('Note: This is a static website with jQuery plugins. Browser-based testing would be needed for full functionality verification.');
