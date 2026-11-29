// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "codesphere-ce0f2.firebaseapp.com",
  projectId: "codesphere-ce0f2",
  storageBucket: "codesphere-ce0f2.firebasestorage.app",
  messagingSenderId: "739125730760",
  appId: "1:739125730760:web:4439e6da8a90935c4274fd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth =getAuth(app);

const provider=new GoogleAuthProvider();

export {auth,provider};