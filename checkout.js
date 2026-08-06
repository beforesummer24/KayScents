document.addEventListener("DOMContentLoaded", function () {
    const checkoutItems = document.getElementById("checkout-items");
    const subtotal = document.getElementById("subtotal");
    const deliveryFee = document.getElementById("delivery-fee");
    const checkoutTotal = document.getElementById("checkout-total");
    const checkoutForm = document.getElementById("checkout-form");
    const successModal = document.getElementById("success-modal");
    const continueShopping = document.getElementById("continue-shopping");
    const placeOrderButton = document.getElementById("place-order-btn");
    const orderNumber = document.getElementById("order-number");

    if (!checkoutItems || !subtotal || !deliveryFee || !checkoutTotal || !checkoutForm || !successModal || !continueShopping || !placeOrderButton) {
        console.error("Checkout page elements are missing.");
        return;
    }

    function parsePrice(value) {
        if (typeof value === "number") return value;
        if (typeof value === "string") {
            const cleaned = value.replace(/[^\d.]/g, "");
            const parsed = Number(cleaned);
            return Number.isFinite(parsed) ? parsed : 0;
        }
        return 0;
    }

    function parseQuantity(value) {
        const parsed = Number(value);
        return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
    }

    function formatMoney(value) {
        return `₦${Number(value).toLocaleString()}`;
    }

    let cart = [];

    try {
        const storedCart = localStorage.getItem("cartItems") || localStorage.getItem("cart");
        cart = storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
        console.error("Unable to read cart:", error);
        cart = [];
    }

    let subtotalAmount = 0;
    const deliveryAmount = 2000;

    checkoutItems.innerHTML = "";

    if (cart.length === 0) {
        checkoutItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cart.forEach(item => {
            const price = parsePrice(item.price);
            const quantity = parseQuantity(item.quantity);
            const itemTotal = price * quantity;

            subtotalAmount += itemTotal;

            const itemDiv = document.createElement("div");
            itemDiv.classList.add("checkout-item");

            itemDiv.innerHTML = `
                <div class="checkout-item-info">
                    <h4>${item.name || "Product"}</h4>
                    <p>${formatMoney(price)} × ${quantity}</p>
                </div>

                <div class="checkout-item-total">
                    ${formatMoney(itemTotal)}
                </div>
            `;

            checkoutItems.appendChild(itemDiv);
        });
    }

    subtotal.textContent = formatMoney(subtotalAmount);
    deliveryFee.textContent = formatMoney(deliveryAmount);
    checkoutTotal.textContent = formatMoney(subtotalAmount + deliveryAmount);

    checkoutForm.addEventListener("submit", function (e) {
        e.preventDefault();

        placeOrderButton.disabled = true;
        placeOrderButton.textContent = "Processing...";
        placeOrderButton.style.opacity = "0.8";

        setTimeout(function () {
            const randomOrder = "KS" + Math.floor(Math.random() * 900000 + 100000);
            orderNumber.textContent = "#" + randomOrder;
            successModal.style.display = "flex";
            localStorage.removeItem("cartItems");
            localStorage.removeItem("cart");
            checkoutForm.reset();
        }, 2000);
    });

    continueShopping.addEventListener("click", function () {
        window.location.href = "index.html";
    });
});
