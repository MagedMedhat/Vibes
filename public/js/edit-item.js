// Add item form functionality with live preview
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('addItemForm');
    const imageInput = document.getElementById('itemImage');
    const imagePreview = document.getElementById('imagePreview');
    const itemPreview = document.getElementById('itemPreview');
    
    // Image preview functionality
    imageInput.addEventListener('input', function() {
        const imageUrl = this.value;
        
        if (imageUrl) {
            imagePreview.innerHTML = `<img src="${imageUrl}" alt="Preview" onerror="this.style.display='none'; imagePreview.innerHTML='<p>Invalid image URL</p>'">`;
        } else {
            imagePreview.innerHTML = '<p>No image preview</p>';
        }
        
        updateLivePreview();
    });
    
    // Live preview update
    function updateLivePreview() {
        const title = document.getElementById('itemTitle').value;
        const image = document.getElementById('itemImage').value;
        const description = document.getElementById('itemDescription').value;
        const price = document.getElementById('itemPrice').value;
        const category = document.getElementById('itemCategory').value;
        
        if (title || image || description || price) {
            itemPreview.innerHTML = `
                <div class="preview-card">
                    ${image ? `<img src="${image}" alt="${title || 'Item'}">` : '<div style="height: 200px; background: #444; display: flex; align-items: center; justify-content: center; border-radius: 8px; margin-bottom: 15px;"><p>No image</p></div>'}
                    ${title ? `<h4>${title}</h4>` : '<h4 style="color: #888;">Item Title</h4>'}
                    ${description ? `<p class="description">${description}</p>` : '<p class="description" style="color: #888;">Item description will appear here</p>'}
                    ${price ? `<div class="price">$${parseFloat(price).toFixed(2)}</div>` : '<div class="price" style="color: #888;">$0.00</div>'}
                    ${category ? `<span class="category">${category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')}</span>` : '<span class="category" style="background: #444; color: #888;">Category</span>'}
                </div>
            `;
        } else {
            itemPreview.innerHTML = '<div class="preview-placeholder"><p>Fill the form to see preview</p></div>';
        }
    }
    
    // Update preview on all input changes
    document.getElementById('itemTitle').addEventListener('input', updateLivePreview);
    document.getElementById('itemDescription').addEventListener('input', updateLivePreview);
    document.getElementById('itemPrice').addEventListener('input', updateLivePreview);
    document.getElementById('itemCategory').addEventListener('change', updateLivePreview);
    
    // REMOVED THE FORM SUBMIT HANDLER
    // The form will now submit naturally to the server
    // No need to prevent default or handle it with JavaScript
});