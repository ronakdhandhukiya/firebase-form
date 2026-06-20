import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCgc1QD_R-XjyUq-i7u9-sjFly36BlMqww",
  authDomain: "fir-01-35d4d.firebaseapp.com",
  databaseURL: "https://fir-01-35d4d-default-rtdb.firebaseio.com",
  projectId: "fir-01-35d4d",
  storageBucket: "fir-01-35d4d.firebasestorage.app",
  messagingSenderId: "751987618687",
  appId: "1:751987618687:web:af88c2836a295877e7604a"
};


export const app = initializeApp(firebaseConfig);


export const db = getDatabase(app);