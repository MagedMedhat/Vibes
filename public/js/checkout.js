// public/js/checkout.js - UPDATED FOR UNIQUE CLASSES
document.addEventListener("DOMContentLoaded", function () {
  // Elements with updated class names
  const deliveryOptions = document.querySelectorAll(
    ".checkout-delivery-option"
  );
  const deliveryAddressSection = document.getElementById(
    "deliveryAddressSection"
  );
  const deliveryFee = document.getElementById("deliveryFee");
  const orderTotal = document.getElementById("orderTotal");
  const orderSubtotal = document.getElementById("orderSubtotal");
  const btnTotal = document.getElementById("btnTotal");
  const checkoutForm = document.getElementById("checkoutForm");

  // Initialize
  updateTotals();
  setupDeliveryOptions();
  setupPhoneValidation();
  setupStreetAddressValidation();
  setupFormValidation();

  // Setup delivery options
  function setupDeliveryOptions() {
    deliveryOptions.forEach((option) => {
      option.addEventListener("click", function () {
        // Remove active class from all options
        deliveryOptions.forEach((opt) => opt.classList.remove("active"));

        // Add active class to clicked option
        this.classList.add("active");

        const type = this.dataset.type;

        // Handle delivery type change
        if (type === "delivery") {
          showDeliveryAddress();
          setDeliveryFee(5.0);
        } else {
          hideDeliveryAddress();
          setDeliveryFee(0.0);
        }

        updateTotals();
      });
    });
  }

  function showDeliveryAddress() {
    deliveryAddressSection.style.display = "block";

    // Smooth animation
    deliveryAddressSection.style.opacity = "0";
    deliveryAddressSection.style.transform = "translateY(-10px)";

    setTimeout(() => {
      deliveryAddressSection.style.transition = "all 0.3s ease";
      deliveryAddressSection.style.opacity = "1";
      deliveryAddressSection.style.transform = "translateY(0)";
    }, 10);
  }

  function hideDeliveryAddress() {
    deliveryAddressSection.style.transition = "all 0.3s ease";
    deliveryAddressSection.style.opacity = "0";
    deliveryAddressSection.style.transform = "translateY(-10px)";

    setTimeout(() => {
      deliveryAddressSection.style.display = "none";

      // Clear all address fields
      const addressInputs =
        deliveryAddressSection.querySelectorAll("input, textarea");
      addressInputs.forEach((input) => {
        input.value = "";
        clearFieldError(input);
      });
    }, 100);
  }

  function setDeliveryFee(amount) {
    deliveryFee.textContent = `$${amount.toFixed(2)}`;
  }

  function updateTotals() {
    const subtotal =
      parseFloat(orderSubtotal.textContent.replace("$", "")) || 0;
    const delivery = parseFloat(deliveryFee.textContent.replace("$", "")) || 0;
    const total = subtotal + delivery;

    orderTotal.textContent = `$${total.toFixed(2)}`;
    btnTotal.textContent = `$${total.toFixed(2)}`;
    syncHiddenFields();
  }

  // Phone number validation
  function setupPhoneValidation() {
    const phoneInput = document.getElementById("customerPhone");
    if (!phoneInput) return;

    // Only allow numbers and limit to 11 digits
    phoneInput.addEventListener("input", function (e) {
      // Remove any non-digit characters
      let value = e.target.value.replace(/\D/g, "");

      // Limit to 11 digits
      if (value.length > 11) {
        value = value.substring(0, 11);
      }

      e.target.value = value;
      clearFieldError(this);
    });

    // Add validation feedback on blur
    phoneInput.addEventListener("blur", function () {
      validatePhoneNumber(this);
    });
  }

  function setupStreetAddressValidation() {
    const streetAddress = document.getElementById("deliveryAddress");
    if (!streetAddress) return;

    streetAddress.addEventListener("input", function () {
      clearFieldError(this);
    });
  }

  function validatePhoneNumber(phoneInput) {
    const value = phoneInput.value.replace(/\D/g, "");
    if (value.length !== 11) {
      showFieldError(phoneInput, "Phone number must be exactly 11 digits");
      return false;
    }
    const validPrefixes = ["010", "011", "012", "015"];
    const prefix = value.substring(0, 3);

    if (!validPrefixes.includes(prefix)) {
      showFieldError(
        phoneInput,
        "Phone number must start with 010, 011, 012, or 015"
      );
      return false;
    }
    clearFieldError(phoneInput);
    return true;
  }

  // Form validation
  function setupFormValidation() {
    if (!checkoutForm) return;

    checkoutForm.addEventListener("submit", function (e) {
      // ALWAYS prevent default first
      e.preventDefault();

      // Clear previous errors
      clearAllErrors();

      // Validate form
      const isValid = validateForm();

      if (!isValid) {
        // Form is invalid - DO NOT submit
        showNotification("Please fix the errors before submitting", "error");
        return false;
      }

      // If form is valid, submit it
      submitValidForm();
    });
  }

  function validateForm() {
    let isValid = true;
    let firstInvalidField = null;

    // 1️⃣ Phone number validation (TOP PRIORITY)
    const phoneInput = document.getElementById("customerPhone");
    if (!phoneInput || !validatePhoneNumber(phoneInput)) {
      isValid = false;
      showFieldError(phoneInput, "Phone number must be exactly 11 digits");
      firstInvalidField = phoneInput;
    }

    // 2️⃣ Delivery address validation (ONLY if phone is valid)
    if (isValid) {
      const activeOption = document.querySelector(
        ".checkout-delivery-option.active"
      );
      if (activeOption && activeOption.dataset.type === "delivery") {
        const streetAddress = document.getElementById("deliveryAddress");
        if (!streetAddress || !streetAddress.value.trim()) {
          isValid = false;
          showFieldError(
            streetAddress,
            "Street address is required for delivery"
          );
          firstInvalidField = streetAddress;

          // Scroll ONLY if address is the first error
          deliveryAddressSection.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
      }
    }

    // 🎯 Focus ONLY ONCE
    if (firstInvalidField) {
      firstInvalidField.focus();
    }

    return isValid;
  }

  function submitValidForm() {
    // Show loading state
    const submitBtn = checkoutForm.querySelector(".checkout-place-order-btn");
    if (submitBtn) {
      const originalContent = submitBtn.innerHTML;
      submitBtn.innerHTML =
        '<i class="fas fa-spinner fa-spin"></i> Processing Order...';
      submitBtn.disabled = true;

      // Submit the form after a short delay (for better UX)
      setTimeout(() => {
        checkoutForm.submit();
      }, 800);
    }
  }

  function clearAllErrors() {
    // Clear field errors
    const errorMessages = document.querySelectorAll(".checkout-error-message");
    errorMessages.forEach((error) => error.remove());

    // Reset field borders
    const inputs = document.querySelectorAll(
      ".checkout-form-group input, .checkout-form-group textarea"
    );
    inputs.forEach((input) => {
      input.style.borderColor = "";
      input.style.boxShadow = "";
    });
  }

  function showFieldError(field, message) {
    if (!field) return;

    field.style.borderColor = "#f44336";
    field.style.boxShadow = "0 0 0 2px rgba(244, 67, 54, 0.2)";

    // Remove any existing error message
    const existingError = field.parentNode.querySelector(
      ".checkout-error-message"
    );
    if (existingError) existingError.remove();

    // Add error message
    const errorDiv = document.createElement("div");
    errorDiv.className = "checkout-error-message";
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;

    field.parentNode.appendChild(errorDiv);
  }

  function clearFieldError(field) {
    if (!field) return;

    field.style.borderColor = "";
    field.style.boxShadow = "";

    const errorDiv = field.parentNode.querySelector(".checkout-error-message");
    if (errorDiv) errorDiv.remove();
  }

  // Notification system
  function showNotification(message, type = "success") {
    const notification = document.createElement("div");
    notification.className = `checkout-notification notification-${type}`;

    const icon = type === "error" ? "fa-exclamation-circle" : "fa-check-circle";

    notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${icon}"></i>
                <span>${message}</span>
            </div>
        `;

    // Add styles if not already added
    if (!document.querySelector("#notification-styles")) {
      const style = document.createElement("style");
      style.id = "notification-styles";
      style.textContent = `
                .checkout-notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: #FFD700;
                    color: #1a1a1a;
                    padding: 15px 20px;
                    border-radius: 10px;
                    z-index: 10000;
                    box-shadow: 0 5px 15px rgba(255, 215, 0, 0.3);
                    transform: translateX(100%);
                    opacity: 0;
                    transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
                    min-width: 300px;
                    max-width: 400px;
                    border-left: 4px solid #d4af37;
                    overflow: hidden;
                }
                
                .checkout-notification.notification-error {
                    background: #f44336;
                    color: white;
                    border-left-color: #d32f2f;
                }
                
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }
            `;
      document.head.appendChild(style);
    }

    // Remove any existing notifications
    const existingNotifications = document.querySelectorAll(
      ".checkout-notification"
    );
    existingNotifications.forEach((notif) => notif.remove());

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.style.transform = "translateX(0)";
      notification.style.opacity = "1";
    }, 10);

    // Auto remove after 4 seconds
    setTimeout(() => {
      notification.style.transform = "translateX(100%)";
      notification.style.opacity = "0";
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 4000);

    // Click to close
    notification.addEventListener("click", function () {
      this.style.transform = "translateX(100%)";
      this.style.opacity = "0";
      setTimeout(() => {
        if (this.parentNode) {
          this.parentNode.removeChild(this);
        }
      }, 300);
    });
  }

  function syncHiddenFields() {
    const activeOption = document.querySelector(
      ".checkout-delivery-option.active"
    );

    const deliveryMethodInput = document.querySelector(
      'input[name="deliveryMethod"]'
    );
    const subtotalInput = document.querySelector('input[name="subtotal"]');
    const deliveryFeeInput = document.querySelector(
      'input[name="deliveryFee"]'
    );
    const totalInput = document.querySelector('input[name="total"]');

    const subtotal =
      parseFloat(orderSubtotal.textContent.replace("$", "")) || 0;
    const delivery = parseFloat(deliveryFee.textContent.replace("$", "")) || 0;
    const total = subtotal + delivery;

    deliveryMethodInput.value = activeOption.dataset.type;
    subtotalInput.value = subtotal;
    deliveryFeeInput.value = delivery;
    totalInput.value = total;
  }

  // Initialize with delivery selected
  showDeliveryAddress();
});
