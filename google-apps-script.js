/**
 * BLOOM FESTIVAL — Google Apps Script
 *
 * HOW TO SET UP:
 * 1. Open your Google Sheet
 * 2. Click Extensions → Apps Script
 * 3. Paste this entire code (SPREADSHEET_ID is already filled)
 * 4. Click Deploy → New deployment → Web app
 * 5. Set "Execute as" = Me, "Who has access" = Anyone
 * 6. Authorize when prompted
 * 7. Copy the Web app URL → paste into .env.local as VITE_GAS_ENDPOINT
 *
 * COLUMNS:
 * A: Timestamp  B: Name  C: Phone  D: Email  E: City
 * F: Instagram  G: Promoter  H: Qty  I: Tickets  J: Attendees  K: Total
 */

var SPREADSHEET_ID = '1MYUAvViULlK9SNgaoPw5MBASgkz15d3nW_c96vwb4v8'

var HEADERS = [
  'Timestamp', 'Name', 'Phone', 'Email', 'City',
  'Instagram', 'Promoter', 'Qty', 'Tickets', 'Attendees', 'Total'
]

function setupSheet(sheet) {
  // Headers
  var headerRange = sheet.getRange(1, 1, 1, HEADERS.length)
  headerRange.setValues([HEADERS])
  headerRange.setFontWeight('bold')
  headerRange.setFontColor('#111111')
  headerRange.setBackground('#BDFF00')
  headerRange.setFontFamily('Arial')
  headerRange.setFontSize(10)

  // Freeze header row
  sheet.setFrozenRows(1)

  // Column widths
  sheet.setColumnWidth(1, 160)  // Timestamp
  sheet.setColumnWidth(2, 150)  // Name
  sheet.setColumnWidth(3, 130)  // Phone
  sheet.setColumnWidth(4, 190)  // Email
  sheet.setColumnWidth(5, 110)  // City
  sheet.setColumnWidth(6, 140)  // Instagram
  sheet.setColumnWidth(7, 130)  // Promoter
  sheet.setColumnWidth(8, 50)   // Qty
  sheet.setColumnWidth(9, 180)  // Tickets
  sheet.setColumnWidth(10, 220) // Attendees
  sheet.setColumnWidth(11, 90)  // Total

  // Header row height
  sheet.setRowHeight(1, 32)

  // Alternating row colors will be applied per row in doPost
}

function styleDataRow(sheet, rowNum) {
  var bg = (rowNum % 2 === 0) ? '#F5F5F0' : '#FFFFFF'
  var range = sheet.getRange(rowNum, 1, 1, HEADERS.length)
  range.setBackground(bg)
  range.setFontSize(10)
  range.setFontFamily('Arial')
  range.setVerticalAlignment('middle')
  sheet.setRowHeight(rowNum, 28)

  // Wrap text in Attendees column (col 10)
  sheet.getRange(rowNum, 10).setWrap(true)
  sheet.setRowHeight(rowNum, Math.max(28, 28))

  // Highlight Total column in lime
  sheet.getRange(rowNum, 11).setFontWeight('bold').setFontColor('#3a7d00')

  // Highlight Qty column
  sheet.getRange(rowNum, 8).setHorizontalAlignment('center').setFontWeight('bold')
}

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet()
    var data = JSON.parse(e.postData.contents)

    // Set up headers + formatting on first submission
    if (sheet.getLastRow() === 0) {
      setupSheet(sheet)
    }

    var nextRow = sheet.getLastRow() + 1

    sheet.appendRow([
      new Date().toLocaleString('fr-FR', { timeZone: 'Africa/Casablanca' }),
      data.name      || '',
      data.phone     || '',
      data.email     || '',
      data.city      || '',
      data.instagram || '',
      data.promoter  || '',
      data.qty       || 1,
      data.tickets   || '',
      data.attendees || '',
      data.total     || ''
    ])

    styleDataRow(sheet, nextRow)

    // Add a thin border around all data
    sheet.getRange(1, 1, nextRow, HEADERS.length)
      .setBorder(true, true, true, true, true, true,
        '#DDDDDD', SpreadsheetApp.BorderStyle.SOLID)

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON)

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON)
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput('BLOOM Festival form endpoint is active.')
    .setMimeType(ContentService.MimeType.TEXT)
}
