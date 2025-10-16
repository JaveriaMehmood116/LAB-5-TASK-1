// --- Global State ---
// Array to store the items currently in the cart. Each item has { name, price, quantity }.
let cart = [];

// Static list of products available for sale
const products = [
    { name: "Muscara", price: 1500.00 },
    { name: "Loose powder", price: 3985.50 },
    { name: "Foundation", price: 7999.99 },
    { name: "Lipstick", price: 2599.00 }
];

// --- Utility Functions ---

/**
 * Shows an error message in the dedicated alert box.
 * @param {string} message - The error message to display.
 */
function displayError(message) {
    const errorBox = document.getElementById('error-message');
    errorBox.textContent = `ERROR: ${message}`;
    errorBox.style.display = 'block'; // Show the alert
    setTimeout(() => {
        errorBox.style.display = 'none'; // Hide after 3 seconds
    }, 3000); 
}

// --- Cart Logic Functions ---

/**
 * Adds an item to the cart or increases its quantity.
 * @param {string} itemName - The name of the product.
 * @param {number} price - The price of the product.
 */
function addToCart(itemName, price) {
    try {
        // Requirement 7: Basic input validation
        if (!itemName || typeof price !== 'number' || price <= 0) {
            throw new Error("Invalid product details provided.");
        }

        // Check if the item already exists in the cart
        const existingItem = cart.find(item => item.name === itemName);

        if (existingItem) {
            // Requirement 4: Increase quantity if item already exists
            existingItem.quantity += 1;
        } else {
            // Add new item to the cart array
            cart.push({
                name: itemName,
                price: price,
                quantity: 1
            });
        }

        // Update the visual display of the cart
        renderCart();

    } catch (error) {
        //  Handle errors
        console.error("Error adding to cart:", error);
        displayError(error.message);
    }
}

/**
 * Removes an item completely from the cart. 
 * @param {string} itemName - The name of the product to remove.
 */
function removeFromCart(itemName) {
    try {
        // Find the index of the item
        const itemIndex = cart.findIndex(item => item.name === itemName);

        if (itemIndex > -1) {
            // Remove the item using splice
            cart.splice(itemIndex, 1);
            
            // Update the visual display
            renderCart();
        } else {
            throw new Error(`Item "${itemName}" not found in cart.`);
        }
    } catch (error) {
        // Requirement 7: Handle errors
        console.error("Error removing from cart:", error);
        displayError(error.message);
    }
}
 
// --- Rendering Functions (DOM Manipulation) ---

/**
 * Renders the static list of products. 
 */
function renderProducts() {
    const listContainer = document.getElementById('product-list');
    listContainer.innerHTML = ''; // Clear existing content

    products.forEach(product => {
        const productElement = document.createElement('div');
        // Simplified card classes
    productElement.className = 'card bg-light border';
    // Display product cards in a horizontal row; they will wrap when the container is narrow
    productElement.style.cssText = 'display:inline-block;width:220px;vertical-align:top;margin:8px;';
        
        // Format price to two decimal places
        const formattedPrice = product.price.toFixed(2);

        productElement.innerHTML = `
            <div class="card-body d-flex justify-content-between align-items-center p-2">
                <div>
                    <p class="card-title fs-6 fw-medium mb-1 text-dark">${product.name}</p>
                    <!-- Price displayed in Rs -->
                    <p class="card-text fs-5 fw-bold accent-color mb-0">Rs ${formattedPrice}</p>
                </div>
                <!-- Requirement 2: Add To Cart Button -->
                <button 
                    onclick="addToCart('${product.name}', ${product.price})" 
                    class="btn btn-simple px-3 py-1"
                >
                    + Add to Cart
                </button>
            </div>
        `;
        listContainer.appendChild(productElement);
    });
}

/**
 * Renders the dynamic shopping cart table and summary. 
 */
function renderCart() {
    const cartItemsBody = document.getElementById('cart-items');
    const cartSummaryDiv = document.getElementById('cart-summary');
    const emptyMessage = document.getElementById('empty-cart-message');
    cartItemsBody.innerHTML = ''; // Clear previous items
    let total = 0;

    if (cart.length === 0) {
        emptyMessage.style.display = 'block';
        cartSummaryDiv.innerHTML = ''; // Clear total
        return;
    }

    emptyMessage.style.display = 'none';

    //  Display cart items using loops
    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td class="py-2 text-start fw-medium text-dark">${item.name}</td>
            <td class="py-2 text-center text-secondary">${item.quantity}</td>
            <!-- Subtotal displayed in Rs -->
            <td class="py-2 text-end accent-color">Rs ${subtotal.toFixed(2)}</td>
            <td class="py-2 text-center">
                <!-- Requirement 6: Remove button -->
                <button 
                    onclick="removeFromCart('${item.name}')" 
                    class="btn btn-sm btn-outline-danger p-1"
                    aria-label="Remove ${item.name} from cart"
                >
                    🗑️
                </button>
            </td>
        `;
        cartItemsBody.appendChild(row);
    });

    // Calculate and display the total price 
    cartSummaryDiv.innerHTML = `
        <span>Total:</span>
        <!-- Total displayed in Rs -->
        <span class="accent-color">Rs ${total.toFixed(2)}</span>
    `;
}

// --- Initialization ---

// Load the product list and initial cart when the window loads
window.onload = function() {
    renderProducts();
    renderCart(); // Render cart initially
};