import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth/web-extension";

const firebaseConfig = {
  apiKey: "AIzaSyAeBCT7-cgaxN2bMzIpLjYUE-7YJjafEPo",
  authDomain: "my-portfolio-49619.firebaseapp.com",
  projectId: "my-portfolio-49619",
  storageBucket: "my-portfolio-49619.firebasestorage.app",
  messagingSenderId: "148954288419",
  appId: "1:148954288419:web:3a7bb4234774ee1e50fc96"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

export default auth;