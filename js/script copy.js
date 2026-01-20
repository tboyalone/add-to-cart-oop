// ========================================
// OBJECT CLASSES FOR SHOPPING CART
// ========================================

// Product Class - Stores product properties
class Product {
    constructor(id, name, price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}

// ShoppingCartItem Class - Stores product and its quantity
class ShoppingCartItem {
    constructor(product, quantity) {
        this.product = product;
        this.quantity = quantity;
    }

    // Method to calculate the total price of this item
    calculateItemTotal() {
        return this.product.price * this.quantity;
    }
}

// ShoppingCart Class - Manages all items in the cart
class ShoppingCart {
    constructor() {
        this.items = [];
    }

    // Get the total number of items in the cart
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    // Add items to the cart
    addItem(product, quantity) {
        // Check if product already exists in cart
        const existingItem = this.items.find(item => item.product.id === product.id);
        
        if (existingItem) {
            // If product exists, increase quantity
            existingItem.quantity += quantity;
        } else {
            // If product doesn't exist, add new item
            const cartItem = new ShoppingCartItem(product, quantity);
            this.items.push(cartItem);
        }
    }

    // Remove items from the cart
    removeItem(productId) {
        this.items = this.items.filter(item => item.product.id !== productId);
    }

    // Display all cart items
    displayCartItems() {
        console.clear();
        console.log("===== SHOPPING CART =====");
        if (this.items.length === 0) {
            console.log("Cart is empty");
            return;
        }

        this.items.forEach((item, index) => {
            console.log(`${index + 1}. ${item.product.name}`);
            console.log(`   Price: $${item.product.price.toFixed(2)}`);
            console.log(`   Quantity: ${item.quantity}`);
            console.log(`   Item Total: $${item.calculateItemTotal().toFixed(2)}`);
            console.log("---");
        });

        // Display total items and grand total
        const totalItems = this.getTotalItems();
        const grandTotal = this.items.reduce((total, item) => total + item.calculateItemTotal(), 0);
        
        console.log(`Total Items: ${totalItems}`);
        console.log(`Grand Total: $${grandTotal.toFixed(2)}`);
        console.log("========================");
    }
}

// ========================================
// DOM SHOPPING CART FUNCTIONALITY
// ========================================

let addNumber = 0;

card = document.querySelectorAll('.card');

card.forEach(
    (product) => {
        var plusBtn = product.querySelector('.add-btn');
        var minusBtn = product.querySelector('.minus-btn');
        var delButton = product.querySelector('.delete-btn');
        var qtyElement = product.querySelector(".quantity");
        var heart = document.querySelector(".heart");
        var qtyItem = Number(
            qtyElement.textContent
        );
        plusBtn.addEventListener('click', () => {
            qtyItem++;
            qtyElement.textContent = qtyItem;
            calc();
        })
        minusBtn.addEventListener('click', () => {
            if (qtyItem > 0) {
                qtyItem--;
                qtyElement.textContent = qtyItem;
                calc();
            }
        })
        delButton.addEventListener('click', () => {
                product.remove();
                calc();
            }
        )
        heart.addEventListener('click', () => {
            heart.classList.toggle("active");
            if (heart.classList.contains("active")) {
                heart.style.color = "red";
            } else {
                heart.style.color = "black";
            }
        })
    }
)

function calc(){
var totalPrice = 0;
var totalPriceElement = document.querySelector('.total');
var priceElements = document.querySelectorAll('.card');
priceElements.forEach((priceElement) => {
    var unitPriceElement = priceElement.querySelector('.unit-price');
    var price = parseFloat(unitPriceElement.textContent.replace('$', ''));
    var qtyElement = priceElement.closest('.card').querySelector('.quantity');
    var qty = parseInt(qtyElement.textContent);
    totalPrice += price * qty;
}); 
totalPriceElement.textContent = `$${totalPrice.toFixed(2)}`;
// This code is for a shopping cart functionality where users can add, remove, and update quantities of products.
// It also includes a heart icon to mark favorite products and calculates the total price of items in the cart.
}