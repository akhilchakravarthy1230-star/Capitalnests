# Capital Nests website

## Run
In this folder run `python -m http.server 8000`, then open http://localhost:8000

## Save customer details to Google Sheets
1. Create a Google Sheet with headings: Date, Name, Phone, Email, Need, Interest, Message.
2. Open Extensions > Apps Script, paste in google-apps-script.js and save.
3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Authorise it.
4. Copy the web app URL (ends in /exec) into SHEET_URL at the top of script.js.
5. Submit a test enquiry and check the sheet.

Keep the sheet private: it holds customers' personal details.

## Replace before going live
Images in images/ (low-resolution crops from the mockup), phone number (index.html and script.js), social links, plots.csv.
Updated website design.
