/**
 * Typing Animation - Reusable for any text string
 * @param {Object} options - Configuration options
 * @param {string} options.text - Text to type
 * @param {number} options.speed - Delay between characters in ms (default: 80)
 * @param {HTMLElement} options.element - Target element to display typed text
 * @param {HTMLElement} options.cursor - Cursor element (optional)
 * @param {boolean} options.showCursor - Show blinking cursor (default: true)
 * @param {Function} options.onComplete - Callback when typing finishes
 */
function typeText(options) {
    const {
        text,
        speed = 80,
        element,
        cursor,
        showCursor = true,
        onComplete
    } = options;

    if (!element || !text) return;

    let index = 0;
    element.textContent = '';

    if (cursor) {
        cursor.classList.remove('hidden');
    }

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        } else {
            if (cursor && showCursor) {
                cursor.classList.remove('hidden');
            }
            if (typeof onComplete === 'function') {
                onComplete();
            }
        }
    }

    type();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const typedTextElement = document.getElementById('typed-text');
    const cursorElement = document.getElementById('cursor');

    const config = {
        text: "Hi, I'm Menna, a Full Stack Developer.",
        speed: 80,
        element: typedTextElement,
        cursor: cursorElement,
        showCursor: true
    };

    typeText(config);
});
