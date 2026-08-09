// Item list functionality
document.addEventListener('DOMContentLoaded', function () {

    // =========================
    // ELEMENTS
    // =========================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const itemCards = document.querySelectorAll('.item-card');
    const searchInput = document.getElementById('menuSearch');

    let activeCategory = 'all';

    // =========================
    // FILTER LOGIC (CATEGORY + SEARCH)
    // =========================
    function applyFilters() {
        const searchText = searchInput ? searchInput.value.toLowerCase() : '';

        itemCards.forEach(card => {
            const itemCategory = card.getAttribute('data-category');

            const titleElement = card.querySelector('.item-title');
            const descElement = card.querySelector('.item-description');

            const title = titleElement ? titleElement.textContent.toLowerCase() : '';
            const description = descElement ? descElement.textContent.toLowerCase() : '';

            const matchesCategory =
                activeCategory === 'all' || itemCategory === activeCategory;

            const matchesSearch =
                title.includes(searchText) || description.includes(searchText);

            card.style.display = matchesCategory && matchesSearch ? 'block' : 'none';
        });
    }

    // =========================
    // CATEGORY FILTER BUTTONS
    // =========================
    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            activeCategory = this.getAttribute('data-category');

            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            applyFilters();
        });
    });

    // =========================
    // SEARCH INPUT
    // =========================
    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }

    // =========================
    // ADD TO CART FUNCTIONALITY
    // =========================
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function () {
            const itemId = this.getAttribute('data-item-id');
            const itemTitle = this.closest('.item-card')
                .querySelector('.item-title').textContent;

            console.log('Added to cart:', itemTitle, itemId);

            if (typeof updateCartCounter === 'function') {
                updateCartCounter();
            }

            showNotification(`${itemTitle} added to cart!`);
        });
    });

    
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;

        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };

        notification.innerHTML = `
            <i class="fas ${icons[type] || icons.success}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;

        // Remove existing notifications
        document.querySelectorAll('.notification').forEach(n => n.remove());

        document.body.appendChild(notification);

        // Force reflow
        void notification.offsetWidth;

        // Animate in
        requestAnimationFrame(() => {
            notification.style.transition = 'all 0.4s ease';
            notification.style.transform = 'translateY(0)';
            notification.style.opacity = '1';
        });

        // Close button
        notification.querySelector('.notification-close')
            .addEventListener('click', () => closeNotification(notification));

        // Auto close
        const autoClose = setTimeout(() => {
            closeNotification(notification);
        }, 4000);

        //notification.addEventListener('mouseenter', () => clearTimeout(autoClose));

        function closeNotification(el) {
            el.style.opacity = '0';
            el.style.transform = 'translateX(100%)';
            setTimeout(() => el.remove(), 400);
        }
    }
});
