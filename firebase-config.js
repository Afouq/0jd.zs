// إعدادات Firebase: انسخوها من Project settings → Your apps → Web app
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};
// إيميل المسؤولة (نفس الإيميل اللي في Authentication)
export const ADMIN_EMAIL = "janakhalifash@gmail.com";
export const isConfigured = () => !/^YOUR_/.test(firebaseConfig.apiKey) && !/^YOUR_/.test(firebaseConfig.projectId);
export const SDK = "https://www.gstatic.com/firebasejs/10.14.1";
