let parent = document.getElementById("p")

let allProducts = []

// ================= FETCH =================
async function loadProducts() {
  let res = await fetch("https://dummyjson.com/products?limit=40")
  let data = await res.json()

  allProducts = data.products
  display(allProducts)
}

loadProducts()

// ================= DISPLAY =================
function display(products) {

  parent.innerHTML = products.map(items => {
    return `
      <div class="card">
        <img src="${items.thumbnail}" width="150px" height="200px">
        <h2>${items.title}</h2>
        <p>${items.description.substring(0, 60)}...</p>
        <mark>${items.price}</mark>
        <button onclick="add(${items.id})">Add Cart</button>
      </div>
    `
  }).join("")
}

// ================= SEARCH =================
function filterD() {

  let search = document.getElementById('input').value.toLowerCase()

  let tempdata = allProducts.filter(items =>
    items.title.toLowerCase().includes(search)
  )

  display(tempdata)
}

// ================= ADD TO CART =================
function add(id) {

  let product = allProducts.find(items => items.id == id)

  let cart = JSON.parse(localStorage.getItem("cart")) || []

  cart.push(product)

  localStorage.setItem("cart", JSON.stringify(cart))

  alert(`${product.title} added to cart`)

  updateCart() // navbar update
}