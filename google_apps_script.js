/**
 * SGC Procurement Pro - Master Departmental Webhook Script
 * 
 * Paste this script into Extensions -> Apps Script in your Google Sheet.
 * Click "Deploy" -> "New Deployment" -> select type "Web App".
 * - Execute as: "Me" (Your account)
 * - Who has access: "Anyone"
 * 
 * This connector implements the multi-tab conditional routing pipeline.
 * It automatically creates worksheets, appends rows, and overwrites status updates.
 */

function doPost(e) {
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: "Invalid JSON input: " + err.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }

  var ticketId = data.ticket_id || "";
  var employee = data.employee || data.employee_name || "";
  var departmentName = data.department || data.department_name || "";
  var category = data.category || "";
  var description = data.description || "";
  var attachedFile = data.attached_file || "invoice_copy.pdf";
  var status = data.status || "Pending";
  var timestamp = data.timestamp || data.date || new Date().toISOString().replace("T", " ").substring(0, 16);

  // 1. CONDITIONAL ROUTING RULES FOR DEPARTMENT TABS
  var tabName = "";
  if (departmentName.indexOf("Equity") >= 0 || departmentName.indexOf("Forex") >= 0) {
    tabName = "Equity_Forex_Dept";
  } else if (departmentName.indexOf("Sales") >= 0) {
    tabName = "Sales_Dept";
  } else if (departmentName.indexOf("Ankit") >= 0) {
    tabName = "Ankit_Sir_Dept";
  } else if (departmentName.indexOf("Pranav") >= 0) {
    tabName = "Pranav_Sir_Dept";
  } else {
    tabName = "Others_Dept"; // Fallback tab name
  }

  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName(tabName);

  // Auto-create departmental worksheet tab with exact standard columns if it doesn't exist
  if (!sheet) {
    sheet = spreadsheet.insertSheet(tabName);
    sheet.appendRow([
      "Date & Timestamp",            // Column A
      "PO Reference Ticket ID",      // Column B
      "Employee Name",              // Column C
      "Procurement Category",       // Column D
      "Requirement Description",     // Column E
      "Attachment File URL / Link",  // Column F
      "Status"                       // Column G
    ]);
    sheet.getRange("A1:G1").setFontWeight("bold").setBackground("#f3f4f6");
    sheet.setFrozenRows(1);
  }

  // 2. DATABASE MAINTENANCE & LIVE OVERWRITE (PREVENT DUPLICATES)
  var rows = sheet.getLastRow();
  var isExisting = false;
  
  if (rows > 1) {
    var ticketIdsRange = sheet.getRange(2, 2, rows - 1, 1).getValues(); // Column B starts at Row 2
    for (var i = 0; i < ticketIdsRange.length; i++) {
      if (ticketIdsRange[i][0] === ticketId) {
        // Ticket found! Overwrite ONLY the Status column (Column G, which is Index 7)
        var rowNumber = i + 2; // Offset for 1-based index and header row
        sheet.getRange(rowNumber, 7).setValue(status);
        isExisting = true;
        break;
      }
    }
  }

  // 3. APPEND NEW ROW IF TICKET DOES NOT EXIST
  if (!isExisting) {
    sheet.appendRow([
      timestamp,     // Column A
      ticketId,      // Column B
      employee,      // Column C
      category,      // Column D
      description,   // Column E
      attachedFile,  // Column F
      status         // Column G
    ]);
  }

  // 4. DISPATCH COMPLETED WEBHOOK STATUS RESPONSE
  return ContentService.createTextOutput(JSON.stringify({
    status: "success",
    action: isExisting ? "overwrite_status" : "append_row",
    target_tab: tabName,
    ticket_id: ticketId
  })).setMimeType(ContentService.MimeType.JSON);
}
