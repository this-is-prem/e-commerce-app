document.addEventListener('DOMContentLoaded', () => {

  const productList = document.getElementById('product-list');
  const cartItems = document.getElementById('cart-items');
  const emptyCartMsg = document.getElementById('empty-cart');
  const cartTotal = document.getElementById('cart-total');
  const totalPriceDisplay = document.getElementById('total-price');
  const checkOutBtn = document.getElementById('checkout-btn');

  const products = [
    { id: 1, name: "Product 1", price: 12.99 },
    { id: 2, name: "Product 2", price: 32.99 },
    { id: 3, name: "Product 3", price: 22.99 },
  ]

  let cart = JSON.parse(localStorage.getItem('products')) || [];


  renderCart()


  products.forEach((product) => {
    const productDiv = document.createElement('div');
    productDiv.classList.add('product');
    productDiv.innerHTML = `<span>${product.name}- $${product.price.toFixed(2)}</span>
    <button data-id ="${product.id}">Add to cart</button>`
    productList.appendChild(productDiv);
  })

  productList.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;
    const productId = parseInt(e.target.getAttribute('data-id'))

    const product = products.find(p => p.id === productId)
    addToCart(product);
  })

  function addToCart(product) {
    cart.push(product);
    renderCart()

  }
  function renderCart() {
    cartItems.innerText = "";
    let totalPrice = 0;
    if (cart.length > 0) {
      emptyCartMsg.classList.add('hidden');
      cartTotal.classList.remove('hidden');
      cart.forEach((item, index) => {
        totalPrice += item.price;
        const cartItemDiv = document.createElement('div');
        cartItemDiv.innerHTML = `${item.name} - $${item.price.toFixed(2)}
        <button class ="remove-cart" data-id =${item.id}>remove from cart</button>`;
        cartItems.appendChild(cartItemDiv);
        totalPriceDisplay.textContent = `$${totalPrice.toFixed(2)}`




      })
    } else {
      cartTotal.classList.add('hidden');
      emptyCartMsg.classList.remove('hidden')

    }
    saveTask();

  }
  checkOutBtn.addEventListener('click', () => {
    cart.length = 0;
    alert('checked out sucessfully !');
    renderCart();
  })

  cartItems.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;
    e.stopPropagation();
    const buttonId = parseInt(e.target.getAttribute('data-id'));
    removeFromCart(buttonId);

  })
  function removeFromCart(id) {
    cart = cart.filter(p => p.id !== id);
    renderCart();
  }

  function saveTask() {
    localStorage.setItem('products', JSON.stringify(cart));
  }

})