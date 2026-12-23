// ======================================================
// CAMPUS CANTEEN - JAVASCRIPT LAB TASK 03
// ======================================================


// ================= VARIABLES & SCOPE ==================

var collegeName = "Campus Canteen";

let studentCount = 100;

const gstRate = 0.05;


// Global Scope Demo

function variableDemo() {

    var food = "Biryani";

    let quantity = 2;

    const price = 150;

    document.getElementById("variableOutput").innerHTML =
        "var food = " + food +
        "<br>let quantity = " + quantity +
        "<br>const price = ₹" + price +
        "<br>College = " + collegeName +
        "<br>Students = " + studentCount +
        "<br>GST Rate = " + (gstRate * 100) + "%";

}


// Function and Block Scope

function scopeDemo() {

    var globalInside = "Function variable";

    let result = "Function scope example";

    if (true) {

        let blockVariable = "Block scoped variable";

        result += "<br>" + blockVariable;

    }

    result += "<br>" + globalInside;

    document.getElementById("scopeOutput").innerHTML = result;

}


// Lexical Scope

function lexicalDemo() {

    let outerMessage = "Outer Function";

    function innerFunction() {

        return "Inner function can access: " + outerMessage;

    }

    document.getElementById("lexicalOutput").innerHTML =
        innerFunction();

}


// ================= FUNCTIONS ==========================


// Function Declaration

function declarationDemo() {

    function greet() {

        return "Hello! This is a Function Declaration.";

    }

    document.getElementById("declarationOutput").textContent =
        greet();

}


// Function Expression

function expressionDemo() {

    const greet = function () {

        return "This is a Function Expression.";

    };

    document.getElementById("expressionOutput").textContent =
        greet();

}


// Arrow Function

function arrowDemo() {

    const add = (a, b) => a + b;

    document.getElementById("arrowOutput").textContent =
        "10 + 20 = " + add(10, 20);

}


// Anonymous Function

function anonymousDemo() {

    setTimeout(function () {

        document.getElementById("anonymousOutput").textContent =
            "Anonymous function executed using setTimeout.";

    }, 300);

}


// IIFE

function iifeDemo() {

    (function () {

        document.getElementById("iifeOutput").textContent =
            "IIFE executed immediately!";

    })();

}


// ================= EVENTS =============================


// Mouse Events

const mouseButton = document.getElementById("mouseButton");

mouseButton.addEventListener("click", function () {

    document.getElementById("mouseOutput").textContent =
        "Mouse click event occurred!";

});

mouseButton.addEventListener("mouseover", function () {

    document.getElementById("mouseOutput").textContent =
        "Mouse moved over the button!";

});


// Keyboard Event

document.getElementById("keyboardInput")
.addEventListener("keyup", function (event) {

    document.getElementById("keyboardOutput").textContent =
        "You typed: " + event.target.value;

});


// Form Event

document.getElementById("demoForm")
.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value;

    document.getElementById("formOutput").textContent =
        "Welcome, " + name + "! Form submitted successfully.";

});


// Window Resize Event

window.addEventListener("resize", function () {

    document.getElementById("windowOutput").textContent =
        "Window width: " + window.innerWidth +
        "px | Height: " + window.innerHeight + "px";

});


// ================= EVENT TRIGGERS ====================


// Inline Trigger

function inlineTriggerDemo() {

    document.getElementById("inlineOutput").textContent =
        "Inline onclick event executed!";

}


// DOM Property Trigger

document.getElementById("domPropertyButton").onclick = function () {

    document.getElementById("domPropertyOutput").textContent =
        "DOM onclick property event executed!";

};


// addEventListener

function listenerFunction() {

    document.getElementById("listenerOutput").textContent =
        "Event listener is active!";

}

document.getElementById("listenerButton")
.addEventListener("click", listenerFunction);


// removeEventListener

document.getElementById("removeListenerButton")
.addEventListener("click", function () {

    document.getElementById("listenerButton")
    .removeEventListener("click", listenerFunction);

    document.getElementById("removeListenerOutput").textContent =
        "Click listener removed. Try the green button again.";

});


// click() Method

document.getElementById("originalButton")
.addEventListener("click", function () {

    document.getElementById("clickOutput").textContent =
        "Original button click event triggered!";

});

function clickTriggerDemo() {

    document.getElementById("originalButton").click();

}


// dispatchEvent()

document.getElementById("dispatchButton")
.addEventListener("click", function () {

    const event = new Event("canteenEvent");

    document.dispatchEvent(event);

});

document.addEventListener("canteenEvent", function () {

    document.getElementById("dispatchOutput").textContent =
        "Custom event dispatched and received!";

});


// CustomEvent()

document.getElementById("customEventButton")
.addEventListener("click", function () {

    const event = new CustomEvent("foodSelected", {

        detail: {
            food: "Veg Fried Rice",
            price: 80
        }

    });

    document.dispatchEvent(event);

});

document.addEventListener("foodSelected", function (event) {

    document.getElementById("customEventOutput").textContent =
        "Food: " + event.detail.food +
        " | Price: ₹" + event.detail.price;

});


// ================= POPUP BOXES =======================


// Alert

function alertDemo() {

    alert("Welcome to Campus Canteen!");

}


// Confirm

function confirmDemo() {

    const choice = confirm("Do you want to continue?");

    document.getElementById("popupOutput").textContent =
        choice ? "You selected OK." : "You selected Cancel.";

}


// Prompt

function promptDemo() {

    const name = prompt("Enter your name:");

    if (name !== null && name.trim() !== "") {

        document.getElementById("popupOutput").textContent =
            "Welcome, " + name + "!";

    } else {

        document.getElementById("popupOutput").textContent =
            "No name entered.";

    }

}


// ================= FOOD MENU ==========================

const foodMenu = [

    {
        id: 1,
        name: "Veg Fried Rice",
        price: 80,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 2,
        name: "Chicken Biryani",
        price: 150,
        image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/FOOD_CATALOG/IMAGES/CMS/2026/1/8/748ae481-646f-45b4-808e-f5deef169b68_663e29f7-23e3-4231-8e9a-dff625040745.jpg"
    },

    {
        id: 3,
        name: "Masala Dosa",
        price: 60,
        image: "https://images.unsplash.com/photo-1743517894265-c86ab035adef?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 4,
        name: "Sandwich",
        price: 50,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 5,
        name: "Fresh Juice",
        price: 40,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=80"
    }

];


// ================= SHOPPING CART =====================

let cart = [];


// Display Food Menu

function displayFoodMenu(items = foodMenu) {

    const foodGrid = document.getElementById("foodGrid");

    foodGrid.innerHTML = "";

    items.forEach(food => {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `

            <img
                src="${food.image}"
                alt="${food.name}"
                loading="lazy"
            >

            <div class="food-info">

                <h3>${food.name}</h3>

                <p class="food-price">₹${food.price}</p>

                <label>Select Quantity:</label>

                <select id="qty-${food.id}">

                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>

                </select>

                <button class="add-btn">
                    Add to Cart
                </button>

            </div>

        `;

        card.querySelector(".add-btn")
        .addEventListener("click", function () {

            const quantity = Number(
                document.getElementById("qty-" + food.id).value
            );

            addToCart(food.id, quantity);

        });

        foodGrid.appendChild(card);

    });

}


// Add Food to Cart

function addToCart(foodId, quantity = 1) {

    const food = foodMenu.find(item => item.id === foodId);

    if (!food) return;

    quantity = Number(quantity);

    const existingItem = cart.find(item => item.id === foodId);

    if (existingItem) {

        existingItem.quantity += quantity;

    } else {

        cart.push({

            id: food.id,
            name: food.name,
            price: food.price,
            quantity: quantity

        });

    }

    displayCart();

}


// Display Cart

function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    cart.forEach(item => {

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `

            <h3>${item.name}</h3>

            <p>Price: ₹${item.price}</p>

            <p>Quantity: ${item.quantity}</p>

            <p>Subtotal: ₹${item.price * item.quantity}</p>

            <button class="increase-btn">+</button>

            <button class="decrease-btn">-</button>

            <button class="remove-btn">Remove</button>

        `;

        div.querySelector(".increase-btn").onclick = function () {

            changeQuantity(item.id, 1);

        };

        div.querySelector(".decrease-btn").onclick = function () {

            changeQuantity(item.id, -1);

        };

        div.querySelector(".remove-btn").onclick = function () {

            removeFromCart(item.id);

        };

        cartItems.appendChild(div);

    });

    calculateBill();

}


// Change Quantity

function changeQuantity(foodId, change) {

    const item = cart.find(item => item.id === foodId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeFromCart(foodId);

    } else {

        displayCart();

    }

}


// Remove Food

function removeFromCart(foodId) {

    cart = cart.filter(item => item.id !== foodId);

    displayCart();

}


// ================= BILL CALCULATION ==================

// 10% Discount Arrow Function

const calculateDiscount = subtotal => subtotal * 0.10;


function calculateBill() {

    let subtotal = 0;

    cart.forEach(item => {

        subtotal += item.price * item.quantity;

    });

    const discount = calculateDiscount(subtotal);

    const afterDiscount = subtotal - discount;

    const gst = afterDiscount * gstRate;

    const total = afterDiscount + gst;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("totalBill").textContent =
        "₹" + total.toFixed(2);

}


// ================= PLACE ORDER =======================

function placeOrder() {

    if (cart.length === 0) {

        alert("Your cart is empty! Please add food items.");

        return;

    }

    const choice = confirm("Are you sure you want to place your order?");

    if (!choice) return;

    const customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {

        alert("Please enter a valid name.");

        return;

    }

    let details = "";

    cart.forEach(item => {

        details +=
            item.name +
            " x " + item.quantity +
            " = ₹" + (item.price * item.quantity) +
            "\n";

    });

    const total = document.getElementById("totalBill").textContent;

    alert(

        "ORDER SUCCESSFUL!\n\n" +

        "Customer: " + customerName + "\n\n" +

        details + "\n" +

        "Total Bill: " + total + "\n\n" +

        "Thank you for ordering!"

    );

    cart = [];

    displayCart();

}


// ================= CLEAR CART ========================

function clearCart() {

    if (cart.length === 0) {

        alert("Your cart is already empty.");

        return;

    }

    if (confirm("Do you want to clear your cart?")) {

        cart = [];

        displayCart();

        alert("Cart cleared successfully!");

    }

}


// ================= FOOD SEARCH ========================

document.getElementById("searchFood")
.addEventListener("input", function () {

    const searchText = this.value.toLowerCase();

    const filteredFood = foodMenu.filter(food =>

        food.name.toLowerCase().includes(searchText)

    );

    displayFoodMenu(filteredFood);

});


// ================= INITIALIZATION ====================

displayFoodMenu();

displayCart();


// ======================================================
// END OF JAVASCRIPT
// ======================================================