// FOOD MENU DATA

const foods = [

    {
        id: 1,
        name: "Cheese Pizza",
        category: "Pizza",
        price: 120,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
        description: "Delicious cheesy pizza"
    },

    {
        id: 2,
        name: "Veg Burger",
        category: "Burgers",
        price: 60,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
        description: "Fresh vegetable burger"
    },

    {
        id: 3,
        name: "Sandwich",
        category: "Sandwiches",
        price: 50,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500",
        description: "Healthy grilled sandwich"
    },

    {
        id: 4,
        name: "Veg Noodles",
        category: "Snacks",
        price: 70,
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500",
        description: "Hot and spicy noodles"
    },

    {
        id: 5,
        name: "French Fries",
        category: "Snacks",
        price: 40,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
        description: "Crispy golden fries"
    },

    {
        id: 6,
        name: "Cold Coffee",
        category: "Drinks",
        price: 50,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",
        description: "Refreshing cold coffee"
    },

    {
        id: 7,
        name: "Masala Dosa",
        category: "Snacks",
        price: 80,
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500",
        description: "South Indian masala dosa"
    },

    {
        id: 8,
        name: "Chocolate Shake",
        category: "Drinks",
        price: 60,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500",
        description: "Creamy chocolate shake"
    },

    {
        id: 9,
        name: "Veg Momos",
        category: "Snacks",
        price: 60,
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500",
        description: "Steamed vegetable momos"
    }

];


// CART ARRAY

let cart = [];


// DISPLAY FOOD ITEMS

function displayFoods() {

    const foodContainer = document.getElementById("food-container");

    foodContainer.innerHTML = "";

    foods.forEach(food => {

        foodContainer.innerHTML += `

            <div class="food-card">

                <img src="${food.image}" alt="${food.name}">

                <div class="food-info">

                    <h3>${food.name}</h3>

                    <p>${food.description}</p>

                    <div class="price">₹${food.price}</div>

                    <button class="add-button"
                        onclick="addToCart(${food.id})">

                        Add to Cart

                    </button>

                </div>

            </div>

        `;

    });

}


// ADD TO CART

function addToCart(id) {

    const food = foods.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            ...food,
            quantity: 1

        });

    }

    updateCart();

    alert(food.name + " added to cart!");

}


// UPDATE CART

function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const totalPrice = document.getElementById("total-price");

    const cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;

    let count = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty!</p>";

    }


    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;


        cartItems.innerHTML += `

            <div class="cart-item">

                <div>

                    <strong>${item.name}</strong>

                    <p>₹${item.price} × ${item.quantity}</p>

                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${item.id}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>

                    <button class="remove-button"
                        onclick="removeItem(${item.id})">

                        Remove

                    </button>

                </div>

            </div>

        `;

    });


    totalPrice.innerText = total;

    cartCount.innerText = count;

}


// CHANGE QUANTITY

function changeQuantity(id, change) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeItem(id);

    } else {

        updateCart();

    }

}


// REMOVE ITEM

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

}


// PLACE ORDER

function placeOrder() {

    if (cart.length === 0) {

        alert("Please add some food items first!");

        return;

    }

    let total = cart.reduce((sum, item) => {

        return sum + item.price * item.quantity;

    }, 0);


    let orderDetails = cart.map(item => {

        return item.name + " x " + item.quantity;

    }).join("\n");


    alert(

        "🎉 Order Placed Successfully!\n\n" +

        "Your Items:\n" + orderDetails +

        "\n\nTotal Amount: ₹" + total +

        "\n\nThank you for ordering with Campus Bites!"

    );


    cart = [];

    updateCart();

}


// INITIALIZE WEBSITE

displayFoods();

updateCart();