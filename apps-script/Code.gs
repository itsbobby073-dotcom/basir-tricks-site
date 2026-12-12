/**
 * RETIRED: This public Apps Script endpoint must not be deployed for visitor data.
 * GitHub Pages cannot enforce owner-only access to a roster. Use a real authenticated
 * backend with server-side authorization before enabling signup or class-history sync.
 */
function doGet() {
  return ContentService.createTextOutput(JSON.stringify({
    ok: false,
    status: "disabled",
    message: "Signup sync is not configured."
  })).setMimeType(ContentService.MimeType.JSON);
}

function doPost() {
  return ContentService.createTextOutput(JSON.stringify({
    ok: false,
    status: "disabled",
    message: "Signup sync is not configured."
  })).setMimeType(ContentService.MimeType.JSON);
}
