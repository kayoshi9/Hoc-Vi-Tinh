// Firebase Web config — Học Vi Tinh (CyberLab, project: cyberlab-e2b6f)
//
// LƯU Ý BẢO MẬT: apiKey của Web app KHÔNG phải secret (Firebase công khai giá trị này).
// Bảo mật thật sự nằm ở:
//   1) Firestore Rules trong firestore.rules (user chỉ đụng được dữ liệu của chính mình)
//   2) Authentication → Authorized domains (chỉ domain đã đăng ký mới đăng nhập được)
// TUYỆT ĐỐI không đặt service-account key / private key vào file này hay bất kỳ file client nào.
//
// measurementId/getAnalytics đã bỏ qua có chủ đích: không cần cho đồng bộ tiến độ,
// và tránh thu thập dữ liệu analytics không cần thiết.
window.FIREBASE_CONFIG = {
    apiKey: "AIzaSyCVsDEk-j_zsupxc6ptqv3mY-pyzvIltiA",
    authDomain: "cyberlab-e2b6f.firebaseapp.com",
    projectId: "cyberlab-e2b6f",
    storageBucket: "cyberlab-e2b6f.firebasestorage.app",
    messagingSenderId: "23553125520",
    appId: "1:23553125520:web:71d2213878e7da8b99fc15"
};
