let cartButtons = document.querySelectorAll(".add-to-cart");
let cart = document.getElementById("cart");
let cartItemsContainer = document.getElementById("cart-items");
let cartTotal = document.getElementById("cart-total");
let cartSidebar = document.getElementById("cart-sidebar");
let closeCart = document.getElementById("close-cart");


const toast = document.getElementById("toast");

function showToast(message){

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    },3000);

}
let cartItems = [];

function parsePriceValue(value) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
}

function updateCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    cartItems.forEach(function(item, index) {
        const price = parsePriceValue(item.price);
        const quantity = Number(item.quantity) || 1;
        total += price * quantity;

        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-header">
                    <h4>${item.name}</h4>
                    <button class="remove-btn" data-index="${index}">❌</button>
                </div>
                <p>₦${price.toLocaleString()}</p>
                <div class="quantity-controls">
                    <button class="decrease-btn" data-index="${index}">-</button>
                    <span>${quantity}</span>
                    <button class="increase-btn" data-index="${index}">+</button>
                </div>
            </div>
        `;
    });

    cartTotal.textContent = "₦" + total.toLocaleString();
    cart.innerHTML = `🛒 My Cart (${cartItems.length})`;

    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    localStorage.setItem("cart", JSON.stringify(cartItems));
}

if (cartSidebar && closeCart) {
    cart.onclick = function () {
        cartSidebar.classList.add("open");
    };

    closeCart.onclick = function () {
        cartSidebar.classList.remove("open");
    };
}

cartButtons.forEach(function(button) {
    button.onclick = function() {
        let perfumeName = button.dataset.name;
        let perfumePrice = Number(button.dataset.price);

        let existingItem = cartItems.find(function(item) {
            return item.name === perfumeName;
        });

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cartItems.push({
                name: perfumeName,
                price: perfumePrice,
                quantity: 1
            });
            showToast("✓ Added to Cart");
        }

        updateCart();
        console.log(`${perfumeName} added to cart`);
    };
});

cartItemsContainer.addEventListener("click", function(event) {
    let target = event.target;
    let index = Number(target.dataset.index);

    if (target.classList.contains("remove-btn")) {
        cartItems.splice(index, 1);
        updateCart();
        return;
    }

    if (target.classList.contains("increase-btn")) {
        cartItems[index].quantity += 1;
        updateCart();
        return;
    }

    if (target.classList.contains("decrease-btn")) {
        if (cartItems[index].quantity > 1) {
            cartItems[index].quantity -= 1;
        } else {
            cartItems.splice(index, 1);
        }
        updateCart();
    }
});

let savedCart = localStorage.getItem("cartItems") || localStorage.getItem("cart");

if (savedCart) {
    try {
        cartItems = JSON.parse(savedCart);
    } catch (error) {
        console.error("Could not load saved cart:", error);
        cartItems = [];
    }
}

updateCart();