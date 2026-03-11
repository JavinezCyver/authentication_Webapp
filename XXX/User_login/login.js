import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCR5Nrrf9IYjWzqq-6Gq0NUjNEo4FxNhKo",
  authDomain: "authentication-c92ac.firebaseapp.com",
  projectId: "authentication-c92ac",
  appId: "1:653777672292:web:812784faf55f62d901a771",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Please enter email and password.");
    return;
  }

  try {

    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    if (user.emailVerified) {

      alert("Login successful!");
      window.location.href = "dashboard.html";

    } else {

      alert("Please verify your Gmail first.");

    }

  } catch (error) {

    alert("Account not found or wrong password.");

  }

});