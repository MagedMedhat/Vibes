document.addEventListener('DOMContentLoaded', function() {
    calculateCartTotals();
    setupCartQuantityListeners();
});

function calculateCartTotals() {
    const cartItems = document.querySelectorAll('.cart-page-item-card');
    let itemCount = 0;
    let subtotal = 0;
    
    cartItems.forEach(item => {
        const quantityInput = item.querySelector('.cart-quantity-input');
        const quantity = parseInt(quantityInput.value) || 0;
        
        const priceElement = item.querySelector('.cart-item-price');
        const priceText = priceElement.textContent.replace('$', '');
        const itemPrice = parseFloat(priceText) / quantity || 0;
        
        itemCount += quantity;
        subtotal += (itemPrice * quantity);
    });
    
    //const delivery = 5.00;
    const totalPrice = subtotal ;
    
    updateCartSummary(itemCount, subtotal, totalPrice);
}

function updateCartSummary(itemCount, subtotal, totalPrice) {
    const itemsCountElement = document.getElementById('cart-items-count');
    const subtotalElement = document.getElementById('cart-subtotal');
    const totalElement = document.getElementById('cart-total-price');
    
    if (itemsCountElement) itemsCountElement.textContent = `(${itemCount})`;
    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `$${totalPrice.toFixed(2)}`;
}

function setupCartQuantityListeners() {
  const cartForms = document.querySelectorAll('.cart-form');

  cartForms.forEach(form => {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

     const formData = new URLSearchParams(new FormData(form));

        fetch(form.action, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formData
        })

        .then(res => res.json())
        .then(data => {
          const cartItem = form.closest('.cart-page-item-card');
          const quantityInput = cartItem.querySelector('.cart-quantity-input');

          if (data.quantity === 0) {
            cartItem.remove();
          } else {
            quantityInput.value = data.quantity;

            const priceElement = cartItem.querySelector('.cart-item-price');
            priceElement.textContent = `$${data.itemTotalPrice.toFixed(2)}`;
          }

          calculateCartTotals();
        })
        .catch(err => console.log(err));
    });
  });
}

