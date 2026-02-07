signupForm.addEventListener("submit", async function(event) {
    event.preventDefault();
  
    if (passwordInput.value !== confirmPasswordInput.value) {
      alert("Passwords don't match!");
      return;
    }
  
    const userData = {
      username: document.getElementById("username").value,
      password: passwordInput.value,
      email: document.getElementById("email").value,
      firstName: document.getElementById("firstName").value,
      lastName: document.getElementById("lastName").value,
      birthdate: document.getElementById("birthdate").value,
      gender: document.getElementById("gender").value,
      favoriteGenres: document.getElementById("favoriteGenres").value
    };
  
    try {
      const response = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
      });
  
      const data = await response.json();
  
      if (response.ok) {
        alert(data.message);
        window.location.href = "login.html"; // Redirect to login page
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (err) {
      console.error("Signup error:", err);
      alert("An error occurred during signup.");
    }
  });
  