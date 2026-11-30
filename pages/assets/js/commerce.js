(function () {
    'use strict';

    var storageKey = 'suha-cart-v1';
    var shippingKey = 'suha-shipping-v1';
    var cart = [];
    var storageAvailable = true;
    var lastOrderKey = 'suha-last-order-v1';
    var feedbackTimer;

    function status(message, warning) {
        var targets = Array.prototype.slice.call(document.querySelectorAll('[data-commerce-status]'));
        var target = targets.find(function (element) {
            var panel = element.closest('.offcanvas, .offcanvas-lg');
            return element.getClientRects().length &&
                window.getComputedStyle(element).visibility !== 'hidden' &&
                !element.classList.contains('visually-hidden') &&
                (!panel || panel.classList.contains('show') || window.matchMedia('(min-width: 992px)').matches);
        }) || targets[0];
        if (target) target.textContent = message;
        if (message && (!target || !target.getClientRects().length)) {
            var feedback = document.getElementById('commerce-feedback');
            if (!feedback) {
                feedback = document.createElement('div');
                feedback.id = 'commerce-feedback';
                feedback.className = 'commerce-feedback';
                feedback.setAttribute('role', 'status');
                feedback.setAttribute('aria-live', 'polite');
                document.body.appendChild(feedback);
            }
            feedback.textContent = message;
            feedback.hidden = false;
            window.clearTimeout(feedbackTimer);
            feedbackTimer = window.setTimeout(function () { feedback.hidden = true; }, 3500);
        }
        if (warning && message) console.warn(message);
    }

    function formatPrice(cents) {
        return (cents / 100).toFixed(2).replace('.', ',') + ' DT';
    }

    function validItem(item) {
        return item && typeof item.id === 'string' && typeof item.name === 'string' &&
            Number.isInteger(item.price) && item.price >= 0 &&
            Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99 &&
            typeof item.image === 'string' && /^assets\/img\/product\/[a-zA-Z0-9._-]+$/.test(item.image);
    }

    function saveCart() {
        if (!storageAvailable) return;
        try {
            window.localStorage.setItem(storageKey, JSON.stringify(cart));
        } catch (error) {
            storageAvailable = false;
            status('Les modifications du panier ne seront conservées que jusqu\'à votre départ de cette page : le stockage du navigateur est indisponible.', true);
        }
    }

    function initialCartFromPage() {
        return Array.prototype.map.call(document.querySelectorAll('[data-cart-item]'), function (row) {
            return {
                id: row.dataset.productId,
                name: row.dataset.productName,
                price: Number(row.dataset.productPrice),
                quantity: Number(row.querySelector('[data-cart-quantity]').value),
                image: row.dataset.productImage
            };
        }).filter(validItem);
    }

    function loadCart() {
        try {
            var saved = window.localStorage.getItem(storageKey);
            if (saved === null) {
                cart = initialCartFromPage();
                saveCart();
                return;
            }
            var parsed = JSON.parse(saved);
            if (!Array.isArray(parsed) || !parsed.every(validItem)) {
                throw new Error('Saved cart data is invalid.');
            }
            cart = parsed;
        } catch (error) {
            storageAvailable = false;
            cart = initialCartFromPage();
            status('Votre panier enregistré est illisible. Cette page utilise un panier temporaire.', true);
        }
    }

    function itemCount() {
        return cart.reduce(function (total, item) { return total + item.quantity; }, 0);
    }

    function subtotal() {
        return cart.reduce(function (total, item) { return total + item.price * item.quantity; }, 0);
    }

    function setText(selector, text) {
        document.querySelectorAll(selector).forEach(function (element) {
            element.textContent = text;
        });
    }

    function createCartRow(item) {
        var row = document.createElement('tr');
        row.dataset.cartItem = '';
        row.dataset.productId = item.id;
        row.dataset.productName = item.name;
        row.dataset.productPrice = String(item.price);
        row.dataset.productImage = item.image;

        var removeCell = document.createElement('th');
        removeCell.scope = 'row';
        var remove = document.createElement('button');
        remove.className = 'remove-product';
        remove.type = 'button';
        remove.dataset.cartRemove = '';
        remove.setAttribute('aria-label', 'Retirer ' + item.name);
        remove.innerHTML = '<i class="ti ti-x" aria-hidden="true"></i>';
        removeCell.appendChild(remove);

        var imageCell = document.createElement('td');
        var image = document.createElement('img');
        image.className = 'rounded';
        image.src = item.image;
        image.alt = item.name;
        imageCell.appendChild(image);

        var nameCell = document.createElement('td');
        var link = document.createElement('a');
        link.className = 'product-title';
        link.href = 'single-product.php';
        link.appendChild(document.createTextNode(item.name));
        var linePrice = document.createElement('span');
        linePrice.className = 'mt-1';
        linePrice.dataset.cartLinePrice = '';
        link.appendChild(linePrice);
        nameCell.appendChild(link);

        var quantityCell = document.createElement('td');
        var quantityWrap = document.createElement('div');
        quantityWrap.className = 'quantity';
        var label = document.createElement('label');
        var inputId = 'cart-quantity-' + item.id.replace(/[^a-zA-Z0-9_-]/g, '-');
        label.className = 'visually-hidden';
        label.htmlFor = inputId;
        label.textContent = 'Quantité : ' + item.name;
        var input = document.createElement('input');
        input.className = 'qty-text';
        input.id = inputId;
        input.type = 'number';
        input.min = '1';
        input.max = '99';
        input.value = String(item.quantity);
        input.dataset.cartQuantity = '';
        quantityWrap.appendChild(label);
        quantityWrap.appendChild(input);
        quantityCell.appendChild(quantityWrap);
        row.append(removeCell, imageCell, nameCell, quantityCell);
        return row;
    }

    function renderCart() {
        var rows = document.querySelector('[data-cart-items]');
        if (rows) {
            rows.replaceChildren();
            cart.forEach(function (item) {
                var row = createCartRow(item);
                row.querySelector('[data-cart-line-price]').textContent =
                    formatPrice(item.price) + ' × ' + item.quantity;
                rows.appendChild(row);
            });
            var empty = document.querySelector('[data-cart-empty]');
            if (empty) empty.hidden = cart.length > 0;
            var table = rows.closest('table');
            if (table) table.hidden = cart.length === 0;
        }

        document.querySelectorAll('[data-cart-count]').forEach(function (element) {
            element.textContent = String(itemCount());
            var link = element.closest('a');
            if (link) link.setAttribute('aria-label', 'Panier, ' + itemCount() + (itemCount() > 1 ? ' articles' : ' article'));
        });
        setText('[data-cart-subtotal]', formatPrice(subtotal()));
        setText('[data-cart-total]', formatPrice(subtotal()));

        var shippingOptions = document.querySelectorAll('[data-shipping-option]');
        var shippingRadio = document.querySelector('[data-shipping-option]:checked');
        var shipping = shippingRadio ? Number(shippingRadio.value) : 0;
        if (!shippingOptions.length) {
            try {
                shipping = Number(window.localStorage.getItem(shippingKey)) || 0;
            } catch (error) {
                storageAvailable = false;
            }
        }
        setText('[data-cart-shipping]', formatPrice(shipping));
        var checkout = document.querySelector('[data-cart-checkout]');
        if (checkout) {
            checkout.href = cart.length ? 'checkout.php' : 'cart.php';
            checkout.setAttribute('aria-disabled', cart.length ? 'false' : 'true');
            checkout.classList.toggle('disabled', cart.length === 0);
        }
        document.querySelectorAll('[data-cart-total]').forEach(function (element) {
            element.textContent = formatPrice(subtotal() + (document.querySelector('[data-cart-shipping]') ? shipping : 0));
        });
        document.querySelectorAll('[data-order-submit]').forEach(function (button) {
            button.disabled = cart.length === 0;
        });
        renderCheckoutItems();
    }

    function renderCheckoutItems() {
        var list = document.querySelector('[data-checkout-items]');
        if (!list) return;
        list.replaceChildren();
        cart.forEach(function (item) {
            var line = document.createElement('li');
            line.className = 'checkout-line';
            var image = document.createElement('img');
            image.src = item.image;
            image.alt = '';
            var name = document.createElement('span');
            name.className = 'checkout-line-name';
            name.textContent = item.name;
            var quantity = document.createElement('small');
            quantity.textContent = formatPrice(item.price) + ' × ' + item.quantity;
            name.appendChild(quantity);
            var total = document.createElement('strong');
            total.textContent = formatPrice(item.price * item.quantity);
            line.append(image, name, total);
            list.appendChild(line);
        });
        var empty = document.querySelector('[data-checkout-empty]');
        if (empty) empty.hidden = cart.length > 0;
    }

    function generateOrderId() {
        var now = new Date();
        var pad = function (number) { return String(number).padStart(2, '0'); };
        return 'CMD-' + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) +
            '-' + String(Math.floor(1000 + Math.random() * 9000));
    }

    function submitOrder(form) {
        if (!cart.length) {
            status('Votre panier est vide. Ajoutez un produit avant de commander.');
            return;
        }
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        var data = new FormData(form);
        var field = function (name) { return String(data.get(name) || '').trim(); };
        var order = {
            externalId: generateOrderId(),
            customer: { fullName: field('fullName'), phone: field('phone'), email: field('email') },
            shipping: {
                governorate: field('governorate'),
                city: field('city'),
                address: field('address'),
                note: field('note')
            },
            items: cart.map(function (item) {
                return { id: item.id, name: item.name, priceCents: item.price, quantity: item.quantity, image: item.image };
            }),
            subtotalCents: subtotal(),
            totalCents: subtotal(),
            paymentMethod: 'cash_on_delivery',
            orderStatus: 'pending'
        };
        var submit = form.querySelector('[data-order-submit]');
        if (submit) submit.disabled = true;

        var endpoint = form.dataset.orderEndpoint;
        var request = endpoint ?
            fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ data: order })
            }).then(function (response) {
                if (!response.ok) throw new Error('Order request failed.');
            }) :
            Promise.resolve();

        request.then(function () {
            try {
                window.localStorage.setItem(lastOrderKey, JSON.stringify({ order: order, createdAt: new Date().toISOString() }));
            } catch (error) {
                storageAvailable = false;
            }
            cart = [];
            saveCart();
            window.location.href = 'order-confirmation.php';
        }).catch(function () {
            if (submit) submit.disabled = cart.length === 0;
            status('Votre commande n\'a pas pu être envoyée. Veuillez réessayer ou nous appeler au +216 97 603 211.', true);
        });
    }

    function renderOrderConfirmation() {
        var root = document.querySelector('[data-order-confirmation]');
        if (!root) return;
        var saved = null;
        try {
            saved = JSON.parse(window.localStorage.getItem(lastOrderKey));
        } catch (error) {
            saved = null;
        }
        var order = saved && saved.order;
        var found = root.querySelector('[data-order-found]');
        var missing = root.querySelector('[data-order-missing]');
        if (!order || !Array.isArray(order.items) || !order.customer || !order.shipping) {
            if (found) found.hidden = true;
            if (missing) missing.hidden = false;
            return;
        }
        if (found) found.hidden = false;
        if (missing) missing.hidden = true;
        var values = {
            id: order.externalId,
            date: saved.createdAt ? new Date(saved.createdAt).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' }) : '',
            name: order.customer.fullName,
            phone: order.customer.phone,
            address: [order.shipping.address, order.shipping.city, order.shipping.governorate].filter(Boolean).join(', '),
            note: order.shipping.note || '—',
            total: formatPrice(order.totalCents)
        };
        Object.keys(values).forEach(function (key) {
            setText('[data-order-field="' + key + '"]', values[key]);
        });
        var list = root.querySelector('[data-order-items]');
        if (list) {
            list.replaceChildren();
            order.items.forEach(function (item) {
                var line = document.createElement('li');
                var label = document.createElement('span');
                label.textContent = item.name + ' × ' + item.quantity;
                var price = document.createElement('strong');
                price.textContent = formatPrice(item.priceCents * item.quantity);
                line.append(label, price);
                list.appendChild(line);
            });
        }
    }

    function addItem(button, quantity, variants) {
        var itemId = button.dataset.productId;
        var itemName = button.dataset.productName;
        (variants || []).forEach(function (variant) {
            itemId += '-' + variant.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        });
        if (variants && variants.length) itemName += ' — ' + variants.join(', ');
        var item = {
            id: itemId,
            name: itemName,
            price: Number(button.dataset.productPrice),
            image: button.dataset.productImage,
            quantity: quantity
        };
        if (!validItem(item)) {
            status('Cet article n\'a pas pu être ajouté au panier. Rechargez la page et réessayez.', true);
            return;
        }
        var existing = cart.find(function (cartItem) { return cartItem.id === item.id; });
        if (existing) {
            existing.quantity = Math.min(99, existing.quantity + item.quantity);
        } else {
            cart.push(item);
        }
        saveCart();
        renderCart();
        status(item.name + ' ajouté au panier.' + (storageAvailable ? '' : ' Les modifications sont temporaires pour cette session.'));
    }

    document.addEventListener('DOMContentLoaded', function () {
        loadCart();
        var savedShipping = null;
        try {
            savedShipping = window.localStorage.getItem(shippingKey);
        } catch (error) {
            storageAvailable = false;
        }
        if (savedShipping) {
            var shippingChoice = document.querySelector('[data-shipping-option][value="' + savedShipping + '"]');
            if (shippingChoice) shippingChoice.checked = true;
        }
        renderCart();
        renderOrderConfirmation();

        document.querySelectorAll('[data-order-form]').forEach(function (form) {
            form.addEventListener('submit', function (event) {
                event.preventDefault();
                submitOrder(form);
            });
        });

        document.addEventListener('click', function (event) {
            var addButton = event.target.closest('[data-cart-add]');
            if (addButton && addButton.type !== 'submit') {
                event.preventDefault();
                addItem(addButton, 1);
                return;
            }
            var removeButton = event.target.closest('[data-cart-remove]');
            if (removeButton) {
                var row = removeButton.closest('[data-cart-item]');
                cart = cart.filter(function (item) { return item.id !== row.dataset.productId; });
                saveCart();
                renderCart();
            }
        });

        document.querySelectorAll('[data-product-form]').forEach(function (form) {
            form.addEventListener('submit', function (event) {
                event.preventDefault();
                var button = form.querySelector('[data-cart-add]');
                var quantity = Number(form.querySelector('[data-cart-quantity], .cart-quantity-input').value);
                if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
                    status('Choisissez une quantité entre 1 et 99.', true);
                    return;
                }
                var variants = [];
                ['colorRadio', 'sizeRadio'].forEach(function (group) {
                    var selected = document.querySelector('input[name="' + group + '"]:checked');
                    if (selected && selected.dataset.optionLabel) {
                        variants.push(selected.dataset.optionLabel);
                    }
                });
                addItem(button, quantity, variants);
            });
        });

        document.addEventListener('change', function (event) {
            if (event.target.matches('[data-cart-quantity]')) {
                var id = event.target.closest('[data-cart-item]').dataset.productId;
                var quantity = Math.max(1, Math.min(99, Number(event.target.value) || 1));
                event.target.value = String(quantity);
                var item = cart.find(function (cartItem) { return cartItem.id === id; });
                if (item) item.quantity = quantity;
                saveCart();
                renderCart();
            }
            if (event.target.matches('[data-shipping-option]')) {
                try {
                    window.localStorage.setItem(shippingKey, event.target.value);
                } catch (error) {
                    storageAvailable = false;
                    status('Le choix de livraison ne sera pas conservé entre les pages : le stockage du navigateur est indisponible.', true);
                }
                renderCart();
            }
        });
        document.addEventListener('click', function (event) {
            var checkout = event.target.closest('[data-cart-checkout]');
            if (checkout && !cart.length) {
                event.preventDefault();
                status('Votre panier est vide. Ajoutez un article avant de continuer.');
            }
        });

    });
}());
