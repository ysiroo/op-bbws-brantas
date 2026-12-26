// Tempel di Google Apps Script, hubungkan ke Spreadsheet
const SS=SpreadsheetApp.getActiveSpreadsheet();
function doGet(){const sh=SS.getSheetByName('DATA')||SS.insertSheet('DATA');
 return ContentService.createTextOutput(JSON.stringify(sh.getDataRange().getValues())).setMimeType(ContentService.MimeType.JSON);}
function doPost(e){const d=JSON.parse(e.postData.contents);
 const sh=SS.getSheetByName('DATA')||SS.insertSheet('DATA');
 sh.appendRow([new Date(),d.type||'',d.nama||'',d.lat||'',d.lng||'',JSON.stringify(d.points||'')]);
 return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);}