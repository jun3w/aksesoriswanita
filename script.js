let cart = [];
let total = 0;

function addCart(product, price){

    cart.push({
        product,
        price
    });

    total += price;

    renderCart();
}

function renderCart(){

    const list = document.getElementById("cartList");

    list.innerHTML = "";

    cart.forEach(item => {

        const li = document.createElement("li");

        li.innerHTML =
        `${item.product} - Rp ${item.price.toLocaleString()}`;

        list.appendChild(li);

    });

    document.getElementById("total").innerHTML =
    `Total : Rp ${total.toLocaleString()}`;
}

function checkoutWA(){

    let pesan =
    "Halo Kak, saya ingin memesan:%0A%0A";

    cart.forEach(item => {

        pesan +=
        `• ${item.product} - Rp ${item.price.toLocaleString()}%0A`;

    });

    pesan += `%0ATotal : Rp ${total.toLocaleString()}`;

    const nomorWA = "6282210492145";

    window.open(
        `https://wa.me/${nomorWA}?text=${pesan}`,
        "_blank"
    );
}