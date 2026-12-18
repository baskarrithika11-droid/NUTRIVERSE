import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCcsMbWCJYvIksf6AiF16h60lK-R-4-uWI",
  authDomain: "nutrikids-e13ed.firebaseapp.com",
  projectId: "nutrikids-e13ed",
  storageBucket: "nutrikids-e13ed.firebasestorage.app",
  messagingSenderId: "905862599617",
  appId:"1:905862599617:web:a7774e039b764a89d51540",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);