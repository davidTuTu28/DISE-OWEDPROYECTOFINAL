import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyC0rUUl93kFJFVzFPdgFXwA2fAjcwGfOao",
  authDomain: "smsd-2d3ff.firebaseapp.com",
  projectId: "smsd-2d3ff",
  storageBucket: "smsd-2d3ff.firebasestorage.app",
  messagingSenderId: "157529449148",
  appId: "1:157529449148:web:6ebfbfeb50971e9b8126b9"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);



export { auth }