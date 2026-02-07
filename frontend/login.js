document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    const errorMessage = document.getElementById("errorMessage");
  
    loginForm.addEventListener("submit", async function (event) {
      event.preventDefault();
  
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value;
  
      if (!username || !password) {
        errorMessage.textContent = "Please enter both username and password.";
        return;
      }
  
      try {
        const response = await fetch("http://localhost:3000/api/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username, password }),
        });
  
        const data = await response.json();
  
        if (response.ok) {
          // Store token in localStorage
          localStorage.setItem("token", data.token);
          localStorage.setItem("user", JSON.stringify(data.user));
          
          // Redirect to home page
          window.location.href = "home.html";
        } else {
          errorMessage.textContent = data.message || "Login failed";
        }
      } catch (error) {
        errorMessage.textContent = "An error occurred. Please try again.";
        console.error("Login error:", error);
      }
    });
  });
  