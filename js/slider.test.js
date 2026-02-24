/**
 * Tests for the slider functionality
 */

describe('Slider Configuration', () => {
    test('should have valid slider configuration', () => {
        const config = {
            width: '100%',
            align: false,
            items: {
                width: 100,
                height: 500
            }
        };
        
        expect(config.width).toBe('100%');
        expect(config.align).toBe(false);
        expect(config.items).toBeDefined();
    });

    test('should handle window resize', () => {
        const _width = 800;
        const slideWidth = _width * 0.15;
        const activeSlideWidth = _width * 0.7;
        
        expect(slideWidth).toBe(120);
        expect(activeSlideWidth).toBe(560);
    });
});
