const firebaseConfig = {
  apiKey: "AIzaSyBgvIl3oxkqQJPGwhuRanWWAH-ER9SlUfs",
  authDomain: "oman-green-track-d31ef.firebaseapp.com",
  projectId: "oman-green-track-d31ef",
  storageBucket: "oman-green-track-d31ef.firebasestorage.app",
  messagingSenderId: "486855746154",
  appId: "1:486855746154:web:a4cd7c8c41f793ca012013"
};

// Initialize Firebase using CDN
firebase.initializeApp(firebaseConfig);

// Firestore reference
const db = firebase.firestore();
const auth = firebase.auth();