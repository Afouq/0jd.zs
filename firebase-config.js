// إعدادات Firebase: انسخوها من Project settings → Your apps → Web app
export const firebaseConfig = {
  apiKey: "AIzaSyAGZUZdkZD-jfHTCMpM89oNM0prYHrWANQ",
  authDomain: "jdzs-733bb.firebaseapp.com",
  projectId: "jdzs-733bb",
  storageBucket: "jdzs-733bb.firebasestorage.app",
  messagingSenderId: "404218440366",
  appId: "1:404218440366:web:29935fc2f19a17d3449b3f"
};
// إيميل المسؤولة (نفس الإيميل اللي في Authentication)
export const ADMIN_EMAIL = "janakhalifash@gmail.com";
export const isConfigured = () => !/^YOUR_/.test(firebaseConfig.apiKey) && !/^YOUR_/.test(firebaseConfig.projectId);
export const SDK = "https://www.gstatic.com/firebasejs/10.14.1";
