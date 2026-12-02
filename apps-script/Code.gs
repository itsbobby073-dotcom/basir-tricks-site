/**
 * Basir Tricks — Signup Sheet Sync (Google Apps Script)
 * 
 * Setup (owner, 5 min, Urdu):
 * 1. Google mein nayi Google Sheet banao (drive.google.com). Naam: "Basir Tricks Signups"
 * 2. Sheet kholo > Extensions > Apps Script
 * 3. Neeche wala code poora us file mein paste karke Save (Ctrl+S) karo
 * 4. Deploy > New deployment > Type: Web app
 *    - Description: Basir Tricks Signup
 *    - Execute as: Me
 *    - Who has access: Anyone (agar "Authenticated users" rakha to bahar wale signup nahi jayenge)
 *    - Deploy > Authorize > Continue > apna Gmail select karo > "Advanced" > "Go to project (unsafe)" > Allow
 * 5. Jo Web App URL mile (/exec wali) usay copy karo
 * 6. Usay GitHub repo mein config.js ki SHEET_WEBHOOK_URL mein paste karke push karo
 *    -> link aisa hoga: https://script.google.com/macros/s/AKfyc.../exec
 * 7. Test: live site par Sign Up karo, Sheet mein naya row ayega kya dekh lo
 *
 * Code har signup ko Sheet ki pehli sheet (Sheet1) mein ek row mein likhta hai.
 * Password kabhi nahi aata — site sirf naam/email/phone/dob bhejti hai.
 */

function doGet(e) {
  return ContentService.createTextOutput("Basir Tricks Signup Sync OK — POST lagao taake row save ho.");
}

function doPost(e) {
  try {
    var body = {};
    if (e.postData && e.postData.contents) {
      body = JSON.parse(e.postData.contents);
    } else if (e.parameter) {
      body = e.parameter;
    }

    var event = body.event || "signup";
    var name = body.name || "";
    var email = body.email || "";
    var phone = body.phone || "";
    var dob = body.dob || "";
    var createdAt = body.createdAt || new Date().toISOString();
    var source = body.source || "";
    var cls = body.className || body.cls || "";

    if (!email && !name) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: "no-name-email" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Headers first row par agar khali hain to lagao
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Time", "Event", "Name", "Email", "Phone", "DOB", "Class", "Source"]);
    }

    sheet.appendRow([createdAt, event, name, email, phone, dob, cls, source]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test: Apps Script editor mein Run doPostTest chalane se Sheet mein test row jayegi
function doPostTest() {
  var fake = { postData: { contents: JSON.stringify({ event: "test", name: "Test User", email: "test@example.com", phone: "0300-0000000", dob: "", createdAt: new Date().toISOString(), source: "Apps Script test" }) } };
  var out = doPost(fake);
  Logger.log(out.getContent());
}
