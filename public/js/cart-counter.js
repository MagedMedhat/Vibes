async function updateCartCounter() {
    try {
        const res = await fetch("/cart-count");
        const data = await res.json();

        const counter = document.querySelector(".cart-count");
        if (counter) counter.textContent = data.count;
    } catch (err) {
        console.error("Cart counter error:", err);
    }
}

// Update every 2 seconds automatically
setInterval(updateCartCounter, 1000);

// Update immediately when page loads
document.addEventListener("DOMContentLoaded", updateCartCounter);
