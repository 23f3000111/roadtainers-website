/**
 * Roadtainers lead-capture Apps Script.
 * Receives POSTed JSON from the React forms, appends to a Google Sheet,
 * and emails info@roadtainers.co.ke.
 *
 * Setup: see README.md in this folder.
 */

const SHEET_NAME       = 'Leads';
const NOTIFY_EMAIL     = 'info@roadtainers.co.ke';
const RATE_LIMIT_MS    = 30 * 1000;        // 1 submission per IP per 30s
const MAX_FIELD_LEN    = 2000;
const ALLOWED_TYPES    = ['quote', 'contact'];

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');

    if (body.website && body.website.length > 0) return jsonOk({ status: 'spam' });
    if (!ALLOWED_TYPES.includes(body.form_type))  return jsonErr('bad form_type');

    // Per-IP rate limit (Apps Script gives a request id we approximate by user IP via header)
    const ip = (e.parameter && e.parameter.ip) || 'unknown';
    const props = PropertiesService.getScriptProperties();
    const lastKey = 'last_' + ip;
    const last = Number(props.getProperty(lastKey) || 0);
    if (Date.now() - last < RATE_LIMIT_MS) return jsonErr('rate_limit');
    props.setProperty(lastKey, String(Date.now()));

    const row = sanitize(body);
    appendRow(row);
    sendEmail(row);

    return jsonOk({ status: 'ok' });
  } catch (err) {
    return jsonErr('server_error: ' + err.message);
  }
}

function doGet() {
  return jsonOk({ status: 'alive', service: 'roadtainers-leads' });
}

function sanitize(body) {
  const trim = (v) => (typeof v === 'string' ? v.slice(0, MAX_FIELD_LEN).trim() : '');
  return {
    timestamp:        new Date().toISOString(),
    form_type:        trim(body.form_type),
    name:             trim(body.name),
    company:          trim(body.company),
    email:            trim(body.email),
    phone:            trim(body.phone),
    country:          trim(body.country),
    service:          trim(body.service),
    cargo:            trim(body.cargo),
    pickup:           trim(body.pickup),
    dropoff:          trim(body.dropoff),
    date:             trim(body.date),
    subject:          trim(body.subject),
    message:          trim(body.message),
    agreed_to_terms:  body.agreed_to_terms === true ? 'yes' : 'no',
  };
}

function appendRow(row) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['timestamp','form_type','name','company','email','phone','country','service','cargo','pickup','dropoff','date','subject','message','agreed_to_terms']);
  }
  sheet.appendRow([
    row.timestamp, row.form_type, row.name, row.company, row.email, row.phone,
    row.country, row.service, row.cargo, row.pickup, row.dropoff, row.date,
    row.subject, row.message, row.agreed_to_terms,
  ]);
}

function sendEmail(row) {
  const subject = row.form_type === 'quote'
    ? 'New quote request from ' + row.name + ' (' + row.company + ')'
    : 'New website message from ' + row.name;

  const lines = [
    'New lead received via roadtainers.co.ke',
    '',
    'Form type: ' + row.form_type,
    'Name: '      + row.name,
    'Company: '   + row.company,
    'Email: '     + row.email,
    'Phone: '     + row.phone,
    'Country: '   + row.country,
    'Service: '   + row.service,
    'Cargo: '     + row.cargo,
    'Pickup: '    + row.pickup,
    'Drop-off: '  + row.dropoff,
    'Date: '      + row.date,
    'Subject: '   + row.subject,
    'Message:',
    row.message,
    '',
    'Submitted: ' + row.timestamp,
  ];

  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: subject,
    body: lines.join('\n'),
    replyTo: row.email || NOTIFY_EMAIL,
  });
}

function jsonOk(obj)  { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
function jsonErr(msg) { return ContentService.createTextOutput(JSON.stringify({ status: 'error', error: msg })).setMimeType(ContentService.MimeType.JSON); }
