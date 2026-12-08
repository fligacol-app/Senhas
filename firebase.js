import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  initializeFirestore,
  doc,
  runTransaction,
  onSnapshot,
  setDoc,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDQifX8xQHEABjFmsyawYmLW6EKZfuxBhk",
  authDomain: "senhas-farmacia.firebaseapp.com",
  projectId: "senhas-farmacia",
  storageBucket: "senhas-farmacia.firebasestorage.app",
  messagingSenderId: "1019917623012",
  appId: "1:1019917623012:web:7a94039ad275d1d4d296f1"
};

const app = initializeApp(firebaseConfig);

export const db = initializeFirestore(app, {
  experimentalAutoDetectLongPolling: true
});

export const ref = doc(db, "senhas", "estado");

export const VAZIO = {
  A: 0,
  B: 0,
  filaA: [],
  filaB: [],
  atual: null,
  ts: 0,
  historico: []
};

export {
  runTransaction,
  onSnapshot,
  setDoc,
  deleteDoc
};
