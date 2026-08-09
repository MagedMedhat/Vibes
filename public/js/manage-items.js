// Manage Items functionality - Enhanced UI only
document.addEventListener("DOMContentLoaded", function () {
  // Get all delete forms
  const deleteForms = document.querySelectorAll(".delete-form");

  // Enhance delete forms with better UI
  deleteForms.forEach((form) => {
    const deleteBtn = form.querySelector(".delete-btn");
    const itemId = form.querySelector('input[name="itemId"]').value;
    const itemTitle = form.closest('tr').querySelector('strong').textContent;

    // Store original button content
    const originalHTML = deleteBtn.innerHTML;
    
    // Enhanced form submission
    form.addEventListener("submit", function (e) {
      // Prevent default to show our enhanced UI first
      e.preventDefault();
      
      // Show enhanced confirmation
      showEnhancedConfirmation(itemTitle, () => {
        // User confirmed - show loading state
        deleteBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        deleteBtn.disabled = true;
        showNotification("Deleting item...", "info");
        
        // Submit the form after a brief delay to show loading state
        setTimeout(() => {
          form.submit();
        }, 1500);
      }, () => {
        // User cancelled - reset button
        deleteBtn.innerHTML = originalHTML;
        deleteBtn.disabled = false;
      });
    });
  });

  // Enhanced confirmation modal
  function showEnhancedConfirmation(itemTitle, onConfirm, onCancel) {
    // Create modal overlay
    const modalOverlay = document.createElement("div");
    modalOverlay.className = "enhanced-modal-overlay";
    modalOverlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2000;
      animation: modalFadeIn 0.3s ease;
    `;
    
    // Create modal content
    const modalContent = document.createElement("div");
    modalContent.className = "enhanced-modal-content";
    modalContent.style.cssText = `
      background: #1a1a1a;
      border-radius: 15px;
      max-width: 500px;
      width: 90%;
      border: 2px solid #FFD700;
      text-align: center;
      animation: modalSlideIn 0.3s ease;
      overflow: hidden;
    `;
    
    modalContent.innerHTML = `
      <div class="modal-header" style="padding: 25px 20px 20px; border-bottom: 1px solid rgba(255, 215, 0, 0.2);">
        <h2 style="color: #FFD700; margin: 0; font-size: 1.5rem;">Confirm Delete</h2>
      </div>
      <div class="modal-body" style="padding: 30px 20px;">
        <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: #F44336; margin-bottom: 20px; display: block;"></i>
        <p style="color: #fff; font-size: 1.1rem; margin: 0; line-height: 1.5;">
          Are you sure you want to delete <strong style="color: #FFD700;">"${itemTitle}"</strong>?
        </p>
        <p style="color: #ccc; font-size: 0.9rem; margin: 10px 0 0;">
          This action cannot be undone.
        </p>
      </div>
      <div class="modal-actions" style="display: flex; gap: 15px; padding: 20px; border-top: 1px solid rgba(255, 215, 0, 0.2);">
        <button class="enhanced-cancel-btn" style="flex: 1; padding: 12px 25px; background: rgba(255, 255, 255, 0.1); color: #fff; border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 8px; cursor: pointer; font-weight: bold; transition: all 0.3s ease;">
          Cancel
        </button>
        <button class="enhanced-confirm-btn" style="flex: 1; padding: 12px 25px; background: #F44336; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; transition: all 0.3s ease;">
          Delete Item
        </button>
      </div>
    `;
    
    // Add to document
    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);
    document.body.style.overflow = "hidden";
    
    // Handle buttons
    const confirmBtn = modalContent.querySelector(".enhanced-confirm-btn");
    const cancelBtn = modalContent.querySelector(".enhanced-cancel-btn");
    
    // Add hover effects
    confirmBtn.addEventListener("mouseenter", () => {
      confirmBtn.style.background = "#d32f2f";
      confirmBtn.style.transform = "translateY(-2px)";
    });
    
    confirmBtn.addEventListener("mouseleave", () => {
      confirmBtn.style.background = "#F44336";
      confirmBtn.style.transform = "translateY(0)";
    });
    
    cancelBtn.addEventListener("mouseenter", () => {
      cancelBtn.style.background = "rgba(255, 255, 255, 0.2)";
      cancelBtn.style.transform = "translateY(-2px)";
    });
    
    cancelBtn.addEventListener("mouseleave", () => {
      cancelBtn.style.background = "rgba(255, 255, 255, 0.1)";
      cancelBtn.style.transform = "translateY(0)";
    });
    
    // Handle confirm
    confirmBtn.addEventListener("click", function() {
      closeModal();
      onConfirm();
    });
    
    // Handle cancel
    cancelBtn.addEventListener("click", function() {
      closeModal();
      onCancel();
    });
    
    // Close on overlay click
    modalOverlay.addEventListener("click", function(e) {
      if (e.target === modalOverlay) {
        closeModal();
        onCancel();
      }
    });
    
    function closeModal() {
      modalOverlay.style.animation = "modalFadeOut 0.3s ease forwards";
      setTimeout(() => {
        if (modalOverlay.parentNode) {
          modalOverlay.parentNode.removeChild(modalOverlay);
        }
        document.body.style.overflow = "";
      }, 300);
    }
  }

  // Enhanced notification function
  function showNotification(message, type = "success") {
    const notification = document.createElement("div");
    notification.className = `enhanced-notification notification-${type}`;
    
    const icons = {
      success: "fa-check-circle",
      error: "fa-exclamation-circle",
      info: "fa-info-circle",
      warning: "fa-exclamation-triangle"
    };
    
    const colors = {
      success: "#FFD700",
      error: "#ff6b6b", 
      info: "#4ecdc4",
      warning: "#ffd93d"
    };
    
    notification.innerHTML = `
      <div class="notification-content" style="display: flex; align-items: center; gap: 12px;">
        <i class="fas ${icons[type] || icons.success}" style="font-size: 1.2rem;"></i>
        <span style="flex: 1;">${message}</span>
        <button class="notification-close" style="background: none; border: none; color: currentColor; cursor: pointer; padding: 4px; border-radius: 4px; opacity: 0.7; transition: opacity 0.3s ease;">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="notification-progress" style="position: absolute; bottom: 0; left: 0; height: 3px; background: currentColor; opacity: 0.3; width: 100%; transform-origin: left; animation: progressBar 4s linear forwards;"></div>
    `;
    
    // Remove any existing notifications
    const existingNotifications = document.querySelectorAll(".enhanced-notification");
    existingNotifications.forEach((notif) => notif.remove());
    
    // Style the notification
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${colors[type] || colors.success};
      color: ${type === 'success' || type === 'warning' ? '#1a1a1a' : 'white'};
      padding: 15px 20px;
      border-radius: 10px;
      z-index: 3000;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
      min-width: 280px;
      max-width: 400px;
      border-left: 4px solid ${type === 'success' ? '#d4af37' : type === 'error' ? '#ff4757' : type === 'info' ? '#45b7af' : '#ffc107'};
      transform: translateX(100%);
      opacity: 0;
      transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
      overflow: hidden;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
      notification.style.transform = "translateX(0)";
      notification.style.opacity = "1";
    });
    
    // Close button functionality
    const closeBtn = notification.querySelector(".notification-close");
    closeBtn.addEventListener("click", () => closeNotification(notification));
    closeBtn.addEventListener("mouseenter", () => {
      closeBtn.style.opacity = "1";
    });
    
    // Auto remove
    const autoRemove = setTimeout(() => closeNotification(notification), 4000);
    
    // Pause on hover
    notification.addEventListener("mouseenter", () => {
      clearTimeout(autoRemove);
      notification.querySelector('.notification-progress').style.animationPlayState = 'paused';
    });
    
    notification.addEventListener("mouseleave", () => {
      setTimeout(() => closeNotification(notification), 2000);
      notification.querySelector('.notification-progress').style.animationPlayState = 'running';
    });
    
    function closeNotification(notifElement) {
      notifElement.style.transition = "all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
      notifElement.style.transform = "translateX(100%)";
      notifElement.style.opacity = "0";
      
      setTimeout(() => {
        if (notifElement.parentNode) {
          notifElement.parentNode.removeChild(notifElement);
        }
      }, 400);
    }
  }

  // Add CSS animations
  if (!document.querySelector('#enhanced-styles')) {
    const style = document.createElement('style');
    style.id = 'enhanced-styles';
    style.textContent = `
      @keyframes modalFadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes modalFadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
      }
      @keyframes modalSlideIn {
        from { 
          opacity: 0;
          transform: scale(0.9) translateY(-20px);
        }
        to { 
          opacity: 1;
          transform: scale(1) translateY(0);
        }
      }
      @keyframes progressBar {
        from { transform: scaleX(1); }
        to { transform: scaleX(0); }
      }
      
      .enhanced-cancel-btn:hover,
      .enhanced-confirm-btn:hover {
        transform: translateY(-2px) !important;
      }
    `;
    document.head.appendChild(style);
  }
});