import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js';
import { getAuth, createUserWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';

export const createUser = createUserWithEmailAndPassword;

const firebaseConfig = {
  apiKey: "AIzaSyBqkaLpP30JtPFyijsLZftBLbNLWUdhOPk",
  authDomain: "elegance-ar-home-decor.firebaseapp.com",
  projectId: "elegance-ar-home-decor",
  storageBucket: "elegance-ar-home-decor.firebasestorage.app",
  messagingSenderId: "916741627820",
  appId: "1:916741627820:web:31597034f1794aabb4e409"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
