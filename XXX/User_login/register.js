import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  sendEmailVerification
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCR5Nrrf9IYjWzqq-6Gq0NUjNEo4FxNhKo",
  authDomain: "authentication-c92ac.firebaseapp.com",
  projectId: "authentication-c92ac",
  appId: "1:653777672292:web:812784faf55f62d901a771",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.getElementById("registerBtn").addEventListener("click", async () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Please fill in all fields.");
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await sendEmailVerification(userCredential.user);

    alert("Account created successfully! Please check your Gmail and verify your email before logging in.");
    window.location.href = "index.html";
  } catch (error) {
    alert(error.message);
  }
});