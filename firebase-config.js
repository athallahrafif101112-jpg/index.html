// firebase-config.js
// Menghubungkan game ke Firebase memakai SDK dari CDN: tanpa Node.js, npm, atau terminal.
//
// File ini adalah ES module, jadi harus dimuat dengan type="module" (sudah diatur lewat
// leaderboard.js di index.html). Alamat CDN dan nomor versi SDK cukup diubah di file ini saja.

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Fungsi Firestore yang dipakai game, di-export ulang dari sini supaya versi SDK
// hanya tertulis di satu tempat (leaderboard.js mengimpornya dari file ini).
export {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Konfigurasi dari Firebase Console (Project settings → Your apps → Web app).
// Nilai ini bukan rahasia, jadi aman berada di repo publik. Yang melindungi data
// adalah aturan Firestore (isi firestore-rules.txt, dipasang di tab Rules).
const firebaseConfig = {
  apiKey: "AIzaSyBXNeMytg3DifBGpiJrwjG-hTidyv8wozQ",
  authDomain: "tangkapbintang101112.firebaseapp.com",
  projectId: "tangkapbintang101112",
  storageBucket: "tangkapbintang101112.firebasestorage.app",
  messagingSenderId: "569415910381",
  appId: "1:569415910381:web:cad2c1005b2eb1c91d1de4",
  measurementId: "G-TXCJ8JJTEL",
};

// Inisialisasi Firebase dan Firestore (database).
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Login (Firebase Auth) tidak dipakai: skor dikirim tanpa akun, jadi getAuth sengaja
// tidak dimuat agar halaman tetap ringan. Kalau suatu saat butuh login, tambahkan:
//
//   import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
//   export const auth = getAuth(app);
//
// Analytics (measurementId) juga tidak dimuat karena game tidak melacak pengunjung.
