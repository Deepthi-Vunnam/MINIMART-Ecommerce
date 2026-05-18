// ================= SIGNUP =================
function signup() {

  let name = document.getElementById("name").value.trim()
  let email = document.getElementById("email").value.trim()
  let password = document.getElementById("password").value.trim()

  let namePattern = /^[A-Za-z]{3,}(\s[A-Za-z]{3,})?$/
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  let passwordPattern = /^(?=.*[A-Z])(?=.*\d).{6,}$/

  if (!name || !email || !password) {
    alert("All fields are required")
    return
  }

  if (!namePattern.test(name)) {
    alert("Name must be at least 3 letters (First or First Last)")
    return
  }

  if (!emailPattern.test(email)) {
    alert("Enter valid email")
    return
  }

  if (!passwordPattern.test(password)) {
    alert("Password must have 1 uppercase, 1 number, min 6 chars")
    return
  }

  let user = { name, email, password }
  localStorage.setItem("user", JSON.stringify(user))

  alert("Signup Successful")

  window.top.location.href = "login.html"
}



// ================= LOGIN =================
function login() {

  let email = document.getElementById("loginEmail").value.trim()
  let password = document.getElementById("loginPassword").value.trim()

  let storedUser = JSON.parse(localStorage.getItem("user"))

  if (!email || !password) {
    alert("Please enter all fields")
    return
  }

  if (!storedUser) {
    alert("No user found. Please signup first")
    return
  }

  if (email === storedUser.email && password === storedUser.password) {

    localStorage.setItem("isLoggedIn", true)

    alert("Login Successful")

    // ✅ CHANGE HERE
    window.top.location.href = "home.html"

  } else {
    alert("Invalid Credentials")
  }
}

