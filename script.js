/* =====================================
   LIBRARY 1: TYPEWRITER.JS
===================================== */

const typewriter = new Typewriter(
    document.getElementById("typewriter"),
    {
        loop: true,
        delay: 60,
        deleteSpeed: 35
    }
);

typewriter
    .typeString("Order Your Favourite Food!")
    .pauseFor(2000)
    .deleteAll()
    .typeString("Fresh Food, Happy Campus!")
    .pauseFor(2000)
    .deleteAll()
    .typeString("Welcome to RGUKT Canteen!")
    .pauseFor(2000)
    .deleteAll()
    .start();


/* =====================================
   LIBRARY 2: PARTICLES.JS
===================================== */

particlesJS("particles-js", {

    particles: {

        number: {
            value: 60,
            density: {
                enable: true,
                value_area: 800
            }
        },

        color: {
            value: "#ffffff"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.6
        },

        size: {
            value: 3,
            random: true
        },

        line_linked: {
            enable: true,
            distance: 150,
            color: "#ffffff",
            opacity: 0.3,
            width: 1
        },

        move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out",
            bounce: false
        }
    },

    interactivity: {

        detect_on: "canvas",

        events: {

            onhover: {
                enable: true,
                mode: "grab"
            },

            onclick: {
                enable: true,
                mode: "push"
            },

            resize: true
        },

        modes: {

            grab: {
                distance: 140,
                line_linked: {
                    opacity: 0.8
                }
            },

            push: {
                particles_nb: 4
            }
        }
    },

    retina_detect: true
});


/* =====================================
   LIBRARY 3: VANILLA TILT.JS
===================================== */

VanillaTilt.init(
    document.querySelectorAll(".food-card"),
    {
        max: 12,
        speed: 400,
        glare: true,
        "max-glare": 0.2
    }
);


/* =====================================
   CAMPUS CANTEEN SHOPPING CART
===================================== */

let cart = [];


/* ADD FOOD TO CART */

function addToCart(name, price) {

    let existingItem = cart.find(
        item => item.name === name
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    displayCart();

    console.log(name + " added to cart");
}


/* DISPLAY CART ITEMS */

function displayCart() {

    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        subtotal += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-row">

                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>
                    <p>Item Total: ₹${itemTotal.toFixed(2)}</p>
                </div>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;

    });


    /* BILL CALCULATION */

    let discount = subtotal * 0.10;

    let afterDiscount = subtotal - discount;

    let gst = afterDiscount * 0.05;

    let total = afterDiscount + gst;


    /* DISPLAY BILL */

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("total").textContent =
        total.toFixed(2);

}


/* REMOVE FOOD ITEM */

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

    console.log("Item removed from cart");

}


/* CLEAR CART */

function clearCart() {

    if (cart.length === 0) {

        alert("Your cart is already empty!");

        return;
    }

    let result = confirm(
        "Are you sure you want to clear your cart?"
    );

    if (result) {

        cart = [];

        displayCart();

        alert("Cart cleared successfully!");

        console.log("Cart cleared");

    }

}


/* PLACE ORDER */

function placeOrder() {

    if (cart.length === 0) {

        alert("Please add food items before placing an order!");

        return;
    }

    let total = document.getElementById("total").textContent;

    let confirmation = confirm(
        "Your total bill is ₹" + total +
        "\nDo you want to confirm your order?"
    );

    if (confirmation) {

        alert(
            "Order placed successfully!\n" +
            "Thank you for ordering from RGUKT Canteen."
        );

        console.log("Order placed. Total bill: ₹" + total);

        cart = [];

        displayCart();

    } else {

        alert("Order cancelled.");

    }

}


/* INITIAL DISPLAY */

displayCart();