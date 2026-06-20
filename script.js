    let cart = [];

    function toggleCart() {
        const section = document.getElementById('cart-section');
        section.style.display = section.style.display === 'none' ? 'block' : 'none';
    }

    function addToCart(name, price) {
        const existing = cart.find(item => item.name === name);
        if (existing) {
            existing.qty++;
        } else {
            cart.push({ name, price, qty: 1 });
        }
        updateCart();
    }

    function removeFromCart(name) {
        cart = cart.filter(item => item.name !== name);
        updateCart();
    }

    function updateCart() {
        const list = document.getElementById('cart-items');
        const total = document.getElementById('cart-total');
        const count = document.getElementById('cart-count');

        const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
        count.textContent = totalQty;

        if (cart.length === 0) {
            list.innerHTML = '<p>O teu carrinho está vazio.</p>';
            total.textContent = '€0,00';
            return;
        }

        list.innerHTML = cart.map(item => `
            <div>
                <span>${item.name} x${item.qty} — €${(item.price * item.qty).toFixed(2)}</span>
                <button onclick="removeFromCart('${item.name}')">Remover</button>
            </div>
        `).join('');

        const totalVal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
        total.textContent = '€' + totalVal.toFixed(2).replace('.', ',');
    }

    function finalizarCompra() {
    if (cart.length === 0) {
        alert('O teu carrinho está vazio!');
        return;
    }
    alert('Encomenda efetuada com sucesso! Obrigado pela tua compra 🧸');
    cart = [];
    updateCart();
}