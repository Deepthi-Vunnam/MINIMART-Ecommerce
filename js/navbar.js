document.addEventListener("DOMContentLoaded", () => {

  let navbar = `
<div class="navbar">

<div class="logo">MiniMart</div>

  <div class="nav-links">
    <a href="home.html">Home</a>
    <a href="about.html">About</a>
    <a href="products.html">Products</a>   
    <a href="contact.html">Contact</a>
  </div>

  <div class="search">
    <input type="text" placeholder="Search..." oninput="filterD()" id="input">
  </div>

  <div class="right">
<a href="cart.html" class="cart-link">
  🛒 <span id="cartcount">0</span>
</a> 
 <span>₹<b id="totalbill">0</b></span>
    <button onclick="logout()">Logout</button>
  </div>
  

</div>
`

  document.getElementById("navbar").innerHTML = navbar

  updateCart()
})


// ================= UPDATE CART (ONLY SOURCE) =================
function updateCart() {

  let cart = JSON.parse(localStorage.getItem("cart")) || []

  let total = cart.reduce((acc, item) => acc + item.price, 0)

  document.getElementById("cartcount").innerText = cart.length
  document.getElementById("totalbill").innerText = total
}


// LOGOUT
function logout() {
  localStorage.removeItem("isLoggedIn")
  window.location.href = "main.html"
}