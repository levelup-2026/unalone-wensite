// Paste into a new standalone project at script.google.com and run setup once.
// Deploy as Web app, execute as yourself, access Anyone.
// Set CONTACT_WEBHOOK_URL to the /exec URL and CONTACT_SHEETS_SECRET to the
// matching value in Project Settings > Script Properties, server-side only.
const spreadsheetId = "1cGXblVCLKIIfNBKs5GGI5fNATFX8ZIVq-1XYVa9JAhw";

function setup() {
  const book = SpreadsheetApp.openById(spreadsheetId);
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty("CONTACT_SHEETS_SECRET")) return;
  const sheet = book.insertSheet("Unalone Enquiries");
  sheet.appendRow(["Submitted (UTC)", "Name", "Phone", "Email", "Contact consent"]);
  sheet.setFrozenRows(1);
  sheet.setColumnWidths(1, 5, 210);
  sheet.getRange("A1:E1").setBackground("#214859").setFontColor("white").setFontWeight("bold");
  props.setProperty("CONTACT_SHEETS_SECRET", Utilities.getUuid() + Utilities.getUuid());
}

function doPost(event) {
  let ok = false;
  try {
    const data = JSON.parse(event.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("CONTACT_SHEETS_SECRET");
    if (secret && data.secret === secret && data.contactConsent === true && data.phone && data.email) {
      const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName("Unalone Enquiries");
      // Store literal text to protect formulas and preserve phone prefixes.
      const fields = [data.createdAt, data.name, data.phone, data.email];
      sheet.appendRow([...fields.map(value => value ? "'" + value : ""), true]);
      SpreadsheetApp.flush();
      ok = true;
    }
  } catch {
    // Keep personal data out of logs and responses.
  }
  return ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
}
