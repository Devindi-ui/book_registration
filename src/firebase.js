import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

//configuration firebase
const firebaseConfig = {
  apiKey: "AIzaSyDiepxSVJ36Lyti2-R1tmeD-tE68Ay_pXY",
  authDomain: "bookregistration-6cf0a.firebaseapp.com",
  databaseURL: "https://bookregistration-6cf0a-default-rtdb.firebaseio.com",
  projectId: "bookregistration-6cf0a",
  storageBucket: "bookregistration-6cf0a.firebasestorage.app",
  messagingSenderId: "332912280217",
  appId: "1:332912280217:web:5847b8b572fad92e422e08",
  measurementId: "G-RF0MFTG9KG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//initialize firestore
const analytics = getAnalytics(app);