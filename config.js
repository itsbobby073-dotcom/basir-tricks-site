// Basir Tricks — Backend Sync Config
// Google Sheet sync: Apps Script Webhook URL yahan lagao.
// Khali chhoro to signup sirf browser localStorage mein save hoga (koi server nahi).
// Setup steps README.md ke neeche "Signup Backend Setup" dekhein.
window.BASIR_BACKEND = {
  // Example: "https://script.google.com/macros/s/AKfyc.../exec"
  SHEET_WEBHOOK_URL: "",
  // Register (class) sync ke liye bhi isi URL par event=register jayega.
  SYNC_ENABLED: true,
  // Basir AI realistic server (Gemini proxy). Khali = free realistic endpoint, phir local fallback.
  AI_SERVER_URL: "https://basir-ai.itsbobby073.workers.dev"
};
