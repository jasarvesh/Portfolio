// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCthtrKNkT4l0--9ma86dM-I-NyyUgADvU",
  authDomain: "sarveshja-c0632.firebaseapp.com",
  databaseURL: "https://sarveshja-c0632-default-rtdb.firebaseio.com",
  projectId: "sarveshja-c0632",
  storageBucket: "sarveshja-c0632.firebasestorage.app",
  messagingSenderId: "711694725937",
  appId: "1:711694725937:web:57fa6d567c6b390f8c3610"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
