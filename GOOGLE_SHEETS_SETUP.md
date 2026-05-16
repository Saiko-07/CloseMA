# Google Sheets Database Integration

To make your application form production-ready, follow these steps to connect it to a Google Sheet.

## 1. Create your Google Sheet
1. Create a new Google Sheet.
2. Name the first row with these headers (matching the `FormData` keys):
   - `fullName`
   - `email`
   - `university`
   - `interestedRole`
   - `whereHeardAbout`
   - `whyJoin`
   - `timestamp` (optional, the script will add this)

## 2. Add the Apps Script
1. In your Google Sheet, go to **Extensions > Apps Script**.
2. Replace the code in `Code.gs` with the following:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  
  // Append row
  sheet.appendRow([
    data.fullName,
    data.email,
    data.university,
    data.interestedRole,
    data.whereHeardAbout,
    data.whyJoin,
    new Date() // Timestamp
  ]);
  
  return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Handle pre-flight CORS requests
function doOptions(e) {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT);
}
```

## 3. Deploy as Web App
1. Click **Deploy > New Deployment**.
2. Select type **Web App**.
3. Description: `Close MA Hiring API`.
4. Execute as: **Me**.
5. Who has access: **Anyone**.
6. Click **Deploy**.
7. Copy the **Web App URL**.

## 4. Update the Website
Paste the URL into `components/application-form.tsx` replacing the placeholder.
