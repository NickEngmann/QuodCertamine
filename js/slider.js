$(function() {
    'use strict';
    
    // Slider configuration
    const sliderConfig = {
        width: '100%',
        align: false,
        items: {
            width: function() {
                return $('#wrapper').width() * 0.15;
            },
            height: 500,
            visible: 1,
            minimum: 1
        },
        scroll: {
            items: 1,
            timeoutDuration: 5000
        },
        auto: true
    };
    
    // Initialize slider with error handling
    try {
        $('#slider').carouFredSel(sliderConfig);
        
        // Log successful initialization
        console.log('Slider initialized successfully');
    } catch (error) {
        console.error('Slider initialization failed:', error);
    }
    
    // Handle window resize with debounce
    let resizeTimeout;
    $(window).on('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            try {
                const slider = $('#slider');
                const _width = $('#wrapper').width();
                
                if (!_width) {
                    console.warn('Wrapper width not available');
                    return;
                }
                
                // Update slide widths
                slider.find('.slide').each(function() {
                    $(this).width(_width * 0.15);
                });
                
                slider.find('.slide.active').width(_width * 0.7);
                
                // Update item width config
                slider.trigger('configuration', ['items.width', _width * 0.15]);
                
                console.log('Slider resized successfully');
            } catch (error) {
                console.error('Slider resize failed:', error);
            }
        }, 100);
    });
});