let cartItems=
JSON.parse(localStorage.getItem("myCart"))||[];

let container =
document.getElementById("cartItems");
let totalElement = document.getElementById("total");
let countElement = document.getElementById("totalItems");

function displayCart(){
    container.innerHTML ="";

    let totalAmount =0;
    let totalQuantity =0;

    if(cartItems.length === 0){
        container.innerHTML=`
        <h2>Your Cart is Empty!</h2>
        <p>Please add some delicious food.</p>`;
    }else{
        cartItems.forEach(function(item,index) {
            let subtotal = item.price * item.quantity;

            totalAmount += subtotal;
            totalQuantity += item.quantity;

            container.innerHTML += `
            <div class="cart-item">
            <h3>${item.name}</h3>
            <p>Price:&#8377;${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Subtotal:&#8377;${subtotal}</p>
            <button onclick = "removeItem(${index})">Remove</button>
            </div>
            <hr>`;   
        });
    }
    totalElement.textContent=totalAmount;
    countElement.textContent=totalQuantity;
}

//Remove Item

function removeItem(index){
    cartItems.splice(index,1);

    localStorage.setItem("myCart",JSON.stringify(cartItems));

    displayCart();
}

//Load cart

displayCart();

