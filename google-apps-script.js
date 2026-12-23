// Paste into your Google Sheet: Extensions > Apps Script
function doPost(e) {
  const p = e.parameter;
  // the leading apostrophe stops Sheets treating input as a formula
  const safe = v => "'" + String(v || '').slice(0, 1000);
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow(
    [new Date(), safe(p.name), safe(p.phone), safe(p.email), safe(p.need), safe(p.interest), safe(p.message)]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
