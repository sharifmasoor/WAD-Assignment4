// Assistant page: sends the customer's request to /api/assistant (Gemini + MongoDB)
// and shows the recommended menu items.
// Same cart as the Menu page (saved in localStorage under the same key).
const CART_KEY = 'alkaram-cart';

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch (err) {
        return [];
    }
}

function addToCart(pick) {
    const cart = loadCart();
    const existing = cart.find(item => item.id === pick.id);
    if (existing) {
        existing.quantity = existing.quantity + 1;
    } else {
        cart.push({ id: pick.id, name: pick.name, price: pick.price, quantity: 1 });
    }
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (err) {
        console.error('Could not save the cart:', err.message);
    }
}

function updateCartBar() {
    const cart = loadCart();
    const items = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.getElementById('cart-bar').textContent =
        'Cart: ' + items + (items === 1 ? ' item' : ' items') + ' | Rs ' +
        total.toLocaleString('en-US') + ' - View cart and checkout';
}

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('ask-form');
    const input = document.getElementById('ask-input');
    const button = document.getElementById('ask-button');
    const chips = document.getElementById('chips');
    const result = document.getElementById('ai-result');

    updateCartBar();

    // Enter sends the request, Shift+Enter adds a new line
    input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            form.requestSubmit();
        }
    });

    // quick-option buttons fill the text box (event delegation)
    chips.addEventListener('click', function (e) {
        const prompt = e.target.dataset.prompt;
        if (prompt === undefined) {
            return;
        }
        input.value = prompt;
        input.focus();
    });

    function showMessage(text, isError) {
        result.textContent = '';
        const p = document.createElement('p');
        p.classList.add(isError ? 'ai-error' : 'ai-loading');
        p.textContent = text;
        result.appendChild(p);
    }

    function createPickCard(pick) {
        const card = document.createElement('article');
        card.classList.add('pick');

        const img = document.createElement('img');
        img.src = '../../assets/images/' + pick.image;
        img.alt = pick.name;

        const body = document.createElement('div');

        const title = document.createElement('h3');
        title.textContent = pick.name + ' - Rs ' + pick.price.toLocaleString('en-US');

        const desc = document.createElement('p');
        desc.textContent = pick.description;

        const reason = document.createElement('p');
        reason.classList.add('pick-reason');
        const label = document.createElement('strong');
        label.textContent = 'Why this choice? ';
        reason.appendChild(label);
        reason.appendChild(document.createTextNode(pick.reason));

        const addButton = document.createElement('button');
        addButton.type = 'button';
        addButton.classList.add('pick-add');
        addButton.textContent = 'Add to Cart';
        addButton.addEventListener('click', function () {
            addToCart(pick);
            updateCartBar();
            addButton.textContent = 'Added \u2713';
            addButton.classList.add('added');
            setTimeout(function () {
                addButton.textContent = 'Add to Cart';
                addButton.classList.remove('added');
            }, 1500);
        });

        body.appendChild(title);
        body.appendChild(desc);
        body.appendChild(reason);
        body.appendChild(addButton);
        card.appendChild(img);
        card.appendChild(body);
        return card;
    }

    function showAnswer(data) {
        result.textContent = '';

        const reply = document.createElement('p');
        reply.classList.add('ai-reply');
        reply.textContent = data.reply;
        result.appendChild(reply);

        data.picks.forEach(function (pick) {
            result.appendChild(createPickCard(pick));
        });
    }

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const message = input.value.trim();

        if (message.length < 3) {
            showMessage('Tell the assistant what you want to eat (at least 3 characters).', true);
            return;
        }

        button.disabled = true;
        showMessage('Looking through the menu...', false);

        try {
            const response = await fetch('/api/assistant', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: message })
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'Something went wrong.');
            }
            showAnswer(data);
        } catch (err) {
            showMessage(err.message, true);
        } finally {
            button.disabled = false;
        }
    });
});
