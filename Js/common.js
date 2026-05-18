// protect page
if (!localStorage.getItem("isLoggedIn")) {
  window.location.href = "login.html"
}

// logout
function logout() {
  localStorage.removeItem("isLoggedIn")
  window.location.href = "login.html"
}
if (!localStorage.getItem("cart")) {
  localStorage.setItem("cart", JSON.stringify([]))
}