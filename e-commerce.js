console.log ("Java Script is Working");

let cart = [];
let total = 0;

function addToCart(name, price, qtyId) {
    let qty = document.getElementById(qtyId).value;
    qty = parseInt(qty);

    if(isNaN(qty) || qty < 1) {
        qty = 1;
    }

    cart.push ({
        name:name,
        price:price,
        qty:qty
    });

    total += price * qty;
    updateCart();
}

// CART 
function updateCart () {
    let list = document.getElementById ("cart-items");
    let totalBox = document.getElementById ("total");
    let count = document.getElementById ("cart-count");
    
    list.innerHTML = "";

    cart.forEach ((item, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
        ${item.name} x${item.qty} - &#8358;${item.price * item.qty}
        <button onclick="removeItem(${index})">❌</button>
        `;
        list.appendChild(li); 
    });

    totalBox.textContent = total.toLocaleString();
    count.textContent = cart.length;
}

// REMOVE ITEMS 
function removeItem(index) {
    total -= cart[index].price * cart[index].qty;
    cart.splice(index, 1);
    updateCart ();
}

// CHECKOUT MODAL 

function openCheckout () {
    showSummary();
    document.getElementById("checkout-modal").style.display = "flex";
}

function closeCheckout () {
    document.getElementById("checkout-modal").style.display="none";
}

function confirmOrder () {
    alert("Order Placed Successfully!");
    cart=[];
    total=0
    updateCart();
    closeCheckout();
}

// SEARCH INPUT 
function searchFood () {
    let input = document.getElementById ("searchInput").value.toLowerCase();
    let cards = document.querySelectorAll (".card");

    cards.forEach(card => {
        let title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// ORDER SUMMARY 
function showSummary () {
    let summaryBox = document.getElementById ("order-summary");
    summaryBox.innerHTML = "";

    cart.forEach(item => {
        summaryBox.innerHTML += `
            <p>${item.name} x${item.qty} = &#8358;${item.price * item.qty}</p>`; 
    });

    summaryBox.innerHTML += `<hr><strong>Total: &#8358;${total.toLocaleString()}</strong>`;
}

// Admin Panel - Add New Product

function addProduct () {
    let name = document.getElementById("admin-name").value;
    let price = document.getElementById("admin-price").value;
    let imageInput = document.getElementById("admin-image");

    if (name ==="" || price === "" || imageInput.files.length === 0) {
        alert("Please fill all fields");
        return;
    }

    let file = imageInput.files[0];
    let reader = new FileReader();

    reader.onload = function () {
        let image = reader.result;
        
        let productBox = document.querySelector(".products");
        
        productBox.innerHTML += `
            <div class="card">
                <img src="${image}">
                <h3>${name}</h3>
                <p>&#8358;${price}</p>
                
                <div class="qty-box">
                    <input type="number" min="1" value="1" id="qty-${name.replace(/\s/g,'')}">
                    <button onclick="addToCart('${name}', ${price}, 'qty-${name.replace(/\s/g,'')}')">Add</button>
                </div>
            </div>
        `;
        
        alert("Product Added!");
        
        document.getElementById("admin-name").value="";
        document.getElementById("admin-price").value="";
        imageInput.value="";
    };

    reader.readAsDataURL(file);

}

// filter Category

function filterCategory(category){
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        if (category === "all" || card.dataset.category === category){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }
    });
}