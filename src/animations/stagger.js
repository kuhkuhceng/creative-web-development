export function setupStagger(selector) {
    const elements = document.querySelectorAll(selector);

    elements.forEach((element, index) => {
        element.style.setProperty('--i', index + 1);
    });
}