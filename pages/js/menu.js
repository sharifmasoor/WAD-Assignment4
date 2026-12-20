/* =====================================================
   menu.js  -  Menu page logic
   - products array (array of objects)
   - dynamic cards  (createElement / appendChild / textContent / dataset)
   - filter (.filter), search, sort (.sort)
   - event delegation + .find() + Add to Cart + .reduce()
   Uses lazyLoadImages() from the shared ../../index.js
   ===================================================== */

// ---------- DATA: products now come from MongoDB through /api/products ----------
const IMG = '../../assets/images/';

let products = [];        // filled by loadProducts() (original list, never changed)

async function loadProducts() {
    const countText = document.getElementById('result-count');
    countText.textContent = 'Loading menu...';
    try {
        const response = await fetch('/api/products');
        if (!response.ok) {
            throw new Error('Server answered ' + response.status);
        }
        const data = await response.json();
        // the database stores only the image file name, so add the folder here
        products = data.map(function (p) {
            return Object.assign({}, p, { image: IMG + p.image });
        });
        updateMenu();
    } catch (err) {
        console.error('Could not load products:', err.message);
        countText.textContent = '';
        const grid = document.getElementById('menu-grid');
        grid.textContent = '';
        const message = document.createElement('p');
        message.classList.add('no-results');
        message.textContent = 'Could not load the menu. Check your connection and refresh the page.';
        grid.appendChild(message);
    }
}

// ---------- STATE ----------
let currentCategory = 'all';
let searchText = '';
let sortOption = 'default';
// The cart is saved in the browser (localStorage) so the Menu page and the
// AI Assistant page share ONE cart, and it survives a page refresh.
const CART_KEY = 'alkaram-cart';

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_KEY));
        if (!Array.isArray(saved)) {
            return [];
        }
        // keep only well-formed items
        return saved.filter(function (item) {
            return item && Number.isInteger(item.id) && typeof item.name === 'string' &&
                typeof item.price === 'number' && Number.isInteger(item.quantity) && item.quantity > 0;
        });
    } catch (err) {
        return [];
    }
}

function saveCart() {
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (err) {
        // storage blocked (private mode): the cart still works for this page visit
    }
}

let cart = loadCart();    // each item: { id, name, price, quantity }

// ---------- SMALL HELPERS ----------
function formatPrice(amount) {
    return 'Rs ' + amount.toLocaleString('en-US');
}

// ---------- 1. DYNAMIC RENDERING ----------
function createProductCard(product) {
    const card = document.createElement('article');
    card.classList.add('card');
    card.dataset.id = product.id;               // data attributes identify the product
    card.dataset.category = product.category;
    card.dataset.name = product.name;

    // image part
    const imgBox = document.createElement('div');
    imgBox.classList.add('card-img');

    if (product.badge !== '') {
        const badge = document.createElement('span');
        badge.classList.add('badge');
        badge.textContent = product.badge;
        imgBox.appendChild(badge);
    }

    const img = document.createElement('img');
    img.dataset.src = product.image;            // data-src (lazy loading), NOT src
    img.alt = product.name;
    imgBox.appendChild(img);

    // text part
    const body = document.createElement('div');
    body.classList.add('card-body');

    const title = document.createElement('h3');
    title.textContent = product.name;

    const desc = document.createElement('p');
    desc.classList.add('desc');
    desc.textContent = product.description;

    const foot = document.createElement('div');
    foot.classList.add('card-foot');

    const price = document.createElement('span');
    price.classList.add('price');
    price.textContent = formatPrice(product.price);

    const button = document.createElement('button');
    button.type = 'button';
    button.classList.add('btn', 'add-btn');
    button.dataset.productId = product.id;      // the button knows which product it belongs to
    button.textContent = '+ Add to Cart';

    foot.appendChild(price);
    foot.appendChild(button);
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(foot);
    card.appendChild(imgBox);
    card.appendChild(body);

    return card;
}

function renderProducts(list) {
    const grid = document.getElementById('menu-grid');
    grid.textContent = '';                      // remove old cards

    if (list.length === 0) {
        const message = document.createElement('p');
        message.classList.add('no-results');
        message.textContent = 'No products found. Try another search or category.';
        grid.appendChild(message);
    } else {
        list.forEach(function (product) {
            grid.appendChild(createProductCard(product));
        });
    }

    document.getElementById('result-count').textContent =
        'Showing ' + list.length + ' of ' + products.length + ' items';

    lazyLoadImages();
}

function getVisibleProducts() {
    const filtered = products.filter(product => {
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchText.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (sortOption === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'name-asc') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
}

function updateMenu() {
    renderProducts(getVisibleProducts());
}

function updateCartSummary() {
    saveCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    document.getElementById('cart-items').textContent = totalItems;
    document.getElementById('cart-total').textContent = formatPrice(totalPrice);
    document.getElementById('cart-pill').textContent =
        'Cart: ' + totalItems + ' items | ' + formatPrice(totalPrice);

    const list = document.getElementById('cart-list');
    list.textContent = '';

    cart.forEach(function (item) {
        const li = document.createElement('li');

        const name = document.createElement('span');
        name.classList.add('cart-item-name');
        name.textContent = item.name + '  x ' + item.quantity;

        const lineTotal = document.createElement('span');
        lineTotal.classList.add('cart-item-total');
        lineTotal.textContent = formatPrice(item.price * item.quantity);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.classList.add('remove-btn');
        removeBtn.dataset.removeId = item.id;
        removeBtn.textContent = 'Remove';

        li.appendChild(name);
        li.appendChild(lineTotal);
        li.appendChild(removeBtn);
        list.appendChild(li);
    });

    if (cart.length === 0) {
        document.getElementById('cart-message').textContent = 'Your cart is empty. Click "Add to Cart" on any item.';
    }
}

function addToCart(productId) {
    // .find() searches the ORIGINAL products array
    const product = products.find(p => p.id === productId);
    if (product === undefined) {
        return false;
    }

    // is it already in the cart?
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem !== undefined) {
        cartItem.quantity = cartItem.quantity + 1;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
    }

    document.getElementById('cart-message').textContent = 'Added "' + product.name + '" to your order.';
    updateCartSummary();
    return true;
}

document.addEventListener('DOMContentLoaded', function () {
    const grid = document.getElementById('menu-grid');
    const categories = document.getElementById('categories');
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const cartList = document.getElementById('cart-list');
    const clearButton = document.getElementById('clear-cart');


    grid.addEventListener('click', function (e) {
        if (!e.target.classList.contains('add-btn')) {
            return;
        }
        const idText = e.target.dataset.productId;
        if (idText === undefined || idText === '') {
            console.log('Add button has no product id');
            return;
        }
        const added = addToCart(Number(idText));
        if (!added) {
            console.log('Product not found for id: ' + idText);
        }
    });

    categories.addEventListener('click', function (e) {
        const category = e.target.dataset.category;
        if (category === undefined) {
            return;
        }
        currentCategory = category;
        const buttons = categories.querySelectorAll('.cat-btn');
        buttons.forEach(function (btn) {
            btn.classList.remove('active');
        });
        e.target.classList.add('active');
        updateMenu();
    });

    searchInput.addEventListener('input', function () {
        searchText = searchInput.value.trim();
        updateMenu();
    });

    sortSelect.addEventListener('change', function () {
        sortOption = sortSelect.value;
        updateMenu();
    });

    cartList.addEventListener('click', function (e) {
        const removeId = e.target.dataset.removeId;
        if (removeId === undefined) {
            return;
        }
        cart = cart.filter(item => item.id !== Number(removeId));
        updateCartSummary();
    });

    clearButton.addEventListener('click', function () {
        cart = [];
        updateCartSummary();
    });

    // ---------- CHECKOUT: send the order to /api/orders (saved in MongoDB) ----------
    const checkoutForm = document.getElementById('checkout-form');
    const checkoutMessage = document.getElementById('checkout-message');

    checkoutForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        checkoutMessage.className = 'checkout-message';

        if (cart.length === 0) {
            checkoutMessage.textContent = 'Add at least one item to your cart first.';
            checkoutMessage.classList.add('error');
            return;
        }

        const submitButton = checkoutForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        checkoutMessage.textContent = 'Placing your order...';

        try {
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    customerName: document.getElementById('customer-name').value,
                    phone: document.getElementById('customer-phone').value,
                    items: cart.map(item => ({ id: item.id, quantity: item.quantity }))
                })
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'Could not place the order.');
            }
            checkoutMessage.textContent = 'Order placed! Total: ' + formatPrice(data.total) +
                '. Your order number is ' + data.orderId + '.';
            checkoutMessage.classList.add('success');
            cart = [];
            updateCartSummary();
            checkoutForm.reset();
        } catch (err) {
            checkoutMessage.textContent = err.message;
            checkoutMessage.classList.add('error');
        } finally {
            submitButton.disabled = false;
        }
    });

    loadProducts();
    updateCartSummary();
});
