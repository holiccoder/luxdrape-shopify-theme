const targetId = '[data-unique="_kbrte62tl"]'

 const svgHTML = `<svg t="1768099675180" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5260" width="18" height="18"><path d="M512 128c212 0 384 172 384 384s-172 384-384 384-384-172-384-384 172-384 384-384m0-64C264.8 64 64 264.8 64 512s200.8 448 448 448 448-200.8 448-448S759.2 64 512 64z m32 704h-64v-64h64v64z m11.2-203.2l-5.6 4.8c-3.2 2.4-5.6 8-5.6 12.8v58.4h-64v-58.4c0-24.8 11.2-48 29.6-63.2l5.6-4.8c56-44.8 83.2-68 83.2-108C598.4 358.4 560 320 512 320c-49.6 0-86.4 36.8-86.4 86.4h-64C361.6 322.4 428 256 512 256c83.2 0 150.4 67.2 150.4 150.4 0 72.8-49.6 112.8-107.2 158.4z" p-id="5261" fill="#8a8a8a"></path></svg>`;

    // 1. Create and configure the span
    const span = document.createElement('span');

    // 2. Set Styles
    span.style.cursor = 'pointer';
    // Display inline-block allows margin-top to function correctly on a span
    span.style.display = 'inline-block'; 

    // 3. Set Attributes based on parameters
    span.setAttribute('onclick', 'toggleWarranty(event)');
    span.setAttribute('data-toggle', '7767766');
    span.setAttribute('data-title', 'i7uuuu');
    
    // 4. Set Content
    span.innerHTML = svgHTML;

    // 5. Find Target and Insert
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
        targetElement.insertAdjacentElement('afterend', span);
    } else {
        console.error(`Element with ID ${targetId} not found.`);
    }