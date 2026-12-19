import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyC2tEk53w5HDwYnBna0OB-ZRymtoyGDsWI",
  authDomain: "lingotiva.firebaseapp.com",
  projectId: "lingotiva",
  storageBucket: "lingotiva.firebasestorage.app",
  messagingSenderId: "547232085016",
  appId: "1:547232085016:web:c12b825e4f5e696d7ebf6d",
  measurementId: "G-NVNS8T6CX0",
};

const app = initializeApp(firebaseConfig);

export default app;

export const analyticsPromise = isSupported().then((supported) =>
  supported ? getAnalytics(app) : null,
);
