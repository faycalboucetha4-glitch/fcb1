let cart = JSON.parse(localStorage.getItem('cart')) || [];

const loginForm = document.getElementById('loginForm');

if(loginForm){

loginForm.addEventListener('submit', function(e){

    e.preventDefault();

    let user = document.getElementById('username').value;
    let pass = document.getElementById('password').value;

    if(user === 'admin' && pass === '1234'){
        window.location.href = 'main.html';
    }
    else{
        document.getElementById('error').innerHTML = 'Wrong Login Information';
    }

});

}

function addToCart(name, price, quantityId){

    let quantity = parseInt(document.getElementById(quantityId).value);

    cart.push({
        name: name,
        price: price,
        quantity: quantity
    });

    localStorage.setItem('cart', JSON.stringify(cart));

    updateCart();

    alert('Product Added Successfully');
}

function updateCart(){

    let total = 0;
    let items = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        items += item.quantity;
    });

    let countElement = document.getElementById('cart-count');
    let totalElement = document.getElementById('cart-total');

    if(countElement){
        countElement.innerHTML = items;
    }

    if(totalElement){
        totalElement.innerHTML = total;
    }
}

function checkout(){

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    alert('Final Total = ' + total + ' DA');

}

updateCart();
function displayCart() {

    let cartItems = document.getElementById("cartItems");
    let totalPrice = document.getElementById("totalPrice");

    if (!cartItems || !totalPrice) {
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {

        let div = document.createElement("div");

        div.innerHTML =
            item.name +
            " x " +
            item.quantity +
            " = $" +
            (item.price * item.quantity);

        cartItems.appendChild(div);

        total += item.price * item.quantity;
    });

    totalPrice.innerHTML = "$" + total;
}

displayCart();
function clearCart() {

    localStorage.removeItem("cart");

    document.getElementById("cartItems").innerHTML = "";

    document.getElementById("totalPrice").innerHTML = "$0";
}