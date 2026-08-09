document.addEventListener('DOMContentLoaded', function() {
    // Add to cart functionality
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const itemTitle = document.querySelector('.item-detail-title').textContent;
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            updateCartCounter();
            // Show success message
            showNotification(`${itemTitle} added to cart!`);
        });
    }

    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        // Choose icon based on type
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
        
        // Remove any existing notifications first
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notif => notif.remove());
        
        // Add to document
        document.body.appendChild(notification);
        
        // Force reflow before animation
        void notification.offsetWidth;
        
        // Slide in animation with bounce
        notification.style.transform = 'translateX(0) translateY(-20px)';
        notification.style.opacity = '0';
        
        // Animate in
        requestAnimationFrame(() => {
            notification.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            notification.style.transform = 'translateX(0) translateY(0)';
            notification.style.opacity = '1';
        });
        
        // Add click to close functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            closeNotification(notification);
        });
        
        // Auto remove after delay
        const autoRemove = setTimeout(() => {
            closeNotification(notification);
        }, 4000);
        
        // Pause auto-remove on hover
        notification.addEventListener('mouseenter', () => {
            clearTimeout(autoRemove);
        });
        
        notification.addEventListener('mouseleave', () => {
            setTimeout(() => {
                closeNotification(notification);
            }, 2000);
        });
        
        function closeNotification(notifElement) {
            notifElement.style.transition = 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            notifElement.style.transform = 'translateX(100%) translateY(0)';
            notifElement.style.opacity = '0';
            
            setTimeout(() => {
                if (notifElement.parentNode) {
                    notifElement.parentNode.removeChild(notifElement);
                }
            }, 400);
        }
    }
    
});