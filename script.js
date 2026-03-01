let cartCount = 0;
let cartItems = [];

function addCart(item) {
  cartCount++;
  cartItems.push(item);
  
  document.getElementById("count").innerText = cartCount;
  
  let list = document.getElementById("cartItems");
  let li = document.createElement("li");
  li.innerText = item;
  list.appendChild(li);
}

function toggleDark() {
  document.getElementById("body").classList.toggle("dark");
}

function openCart() {
  document.getElementById("cartBox").style.display = "block";
}

function closeCart() {
  document.getElementById("cartBox").style.display = "none";
}