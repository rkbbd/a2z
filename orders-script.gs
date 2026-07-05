/**
 * LEDGER — Sheet-backed backend
 * ------------------------------
 * Paste this whole file into the Apps Script editor attached to your
 * Google Sheet (Extensions > Apps Script), then deploy as a Web App.
 * Full steps are in SETUP.md.
 *
 * This script is the ENTIRE backend for the store:
 *  - Products tab   -> product catalog (source of truth)
 *  - Settings tab   -> store name + admin password (key/value)
 *  - Orders tab     -> every order placed on the site
 */

function doGet(e) {
  try {
    var action = e.parameter.action;
    if (action === 'getProducts') {
      return json({ result: 'success', products: getProducts() });
    }
    if (action === 'getPublicSettings') {
      var s = getSettings();
      return json({ result: 'success', settings: { storeName: s.storeName || 'LEDGER' } });
    }
    if (action === 'getOrders') {
      if (!authOK(e.parameter.password)) return json({ result: 'error', message: 'Unauthorized' });
      return json({ result: 'success', orders: getOrders() });
    }
    return json({ result: 'error', message: 'Unknown action: ' + action });
  } catch (err) {
    return json({ result: 'error', message: String(err) });
  }
}

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    var action = body.action;
    var payload = body.payload || {};

    if (action === 'placeOrder') {
      placeOrder(payload);
      return json({ result: 'success' });
    }
    if (action === 'checkAdminPassword') {
      return json({ result: 'success', valid: authOK(payload.password) });
    }
    if (action === 'saveProduct') {
      if (!authOK(payload.adminPassword)) return json({ result: 'error', message: 'Unauthorized' });
      saveProduct(payload.product);
      return json({ result: 'success', products: getProducts() });
    }
    if (action === 'deleteProduct') {
      if (!authOK(payload.adminPassword)) return json({ result: 'error', message: 'Unauthorized' });
      deleteProduct(payload.id);
      return json({ result: 'success', products: getProducts() });
    }
    if (action === 'saveSettings') {
      if (!authOK(payload.currentPassword)) return json({ result: 'error', message: 'Current password is incorrect' });
      writeSettings({
        storeName: payload.storeName,
        adminPassword: payload.newPassword || undefined
      });
      return json({ result: 'success' });
    }
    return json({ result: 'error', message: 'Unknown action: ' + action });
  } catch (err) {
    return json({ result: 'error', message: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function authOK(pw) {
  var s = getSettings();
  return String(pw) === String(s.adminPassword || 'admin123');
}

/* ---------------- Products ---------------- */

function getProductsSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Products');
  if (!sheet) sheet = ss.insertSheet('Products');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['ID', 'Name', 'Category', 'Price', 'Stock', 'Image', 'Description']);
    sheet.setFrozenRows(1);
    seedProducts(sheet);
  }
  return sheet;
}

function seedProducts(sheet) {
  [
    ['p1', 'Waxed Canvas Tote', 'Bags', 1450, 12, 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&q=80', 'Heavyweight waxed canvas, brass hardware.'],
    ['p2', 'Enamel Camp Mug', 'Kitchen', 420, 30, 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?w=600&q=80', 'Chip-resistant enamel, holds heat.'],
    ['p3', 'Linen Table Runner', 'Home', 980, 8, 'https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&q=80', 'Stonewashed European linen.']
  ].forEach(function (r) { sheet.appendRow(r); });
}

function getProducts() {
  var values = getProductsSheet().getDataRange().getValues();
  var out = [];
  for (var i = 1; i < values.length; i++) {
    var r = values[i];
    if (!r[0]) continue;
    out.push({ id: String(r[0]), name: r[1], category: r[2], price: Number(r[3]) || 0, stock: Number(r[4]) || 0, image: r[5], desc: r[6] });
  }
  return out;
}

function saveProduct(p) {
  var sheet = getProductsSheet();
  var values = sheet.getDataRange().getValues();
  var id = p.id;
  var rowIndex = -1;
  if (id) {
    for (var i = 1; i < values.length; i++) {
      if (String(values[i][0]) === String(id)) { rowIndex = i + 1; break; }
    }
  }
  if (!id) id = 'p' + new Date().getTime();
  var row = [id, p.name || '', p.category || '', Number(p.price) || 0, Number(p.stock) || 0, p.image || '', p.desc || ''];
  if (rowIndex > 0) sheet.getRange(rowIndex, 1, 1, 7).setValues([row]);
  else sheet.appendRow(row);
}

function deleteProduct(id) {
  var sheet = getProductsSheet();
  var values = sheet.getDataRange().getValues();
  for (var i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(id)) { sheet.deleteRow(i + 1); break; }
  }
}

function decrementStock(cart) {
  if (!cart || !cart.length) return;
  var sheet = getProductsSheet();
  var values = sheet.getDataRange().getValues();
  cart.forEach(function (ci) {
    for (var i = 1; i < values.length; i++) {
      if (String(values[i][0]) === String(ci.id)) {
        var newStock = Math.max(0, Number(values[i][4]) - Number(ci.qty));
        sheet.getRange(i + 1, 5).setValue(newStock);
        values[i][4] = newStock;
        break;
      }
    }
  });
}

/* ---------------- Settings ---------------- */

function getSettingsSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Settings');
  if (!sheet) sheet = ss.insertSheet('Settings');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Key', 'Value']);
    sheet.setFrozenRows(1);
    sheet.appendRow(['storeName', 'LEDGER']);
    sheet.appendRow(['adminPassword', 'admin123']);
  }
  return sheet;
}

function getSettings() {
  var values = getSettingsSheet().getDataRange().getValues();
  var out = {};
  for (var i = 1; i < values.length; i++) {
    if (values[i][0]) out[values[i][0]] = values[i][1];
  }
  return out;
}

function writeSettings(obj) {
  var sheet = getSettingsSheet();
  var values = sheet.getDataRange().getValues();
  Object.keys(obj).forEach(function (key) {
    if (obj[key] === undefined || obj[key] === '') return;
    var found = false;
    for (var i = 1; i < values.length; i++) {
      if (values[i][0] === key) { sheet.getRange(i + 1, 2).setValue(obj[key]); found = true; break; }
    }
    if (!found) sheet.appendRow([key, obj[key]]);
  });
}

/* ---------------- Orders ---------------- */

function getOrdersSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Orders');
  if (!sheet) sheet = ss.insertSheet('Orders');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Order ID', 'Date', 'Customer Name', 'Phone', 'City', 'Address', 'Items', 'Total', 'Payment', 'Notes', 'Status']);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function placeOrder(o) {
  var sheet = getOrdersSheet();
  sheet.appendRow([
    o.orderId || '',
    o.date ? new Date(o.date) : new Date(),
    o.name || '', o.phone || '', o.city || '', o.address || '',
    o.items || '', o.total || 0, o.payment || '', o.notes || '',
    'New'
  ]);
  decrementStock(o.cart);
}

function getOrders() {
  var values = getOrdersSheet().getDataRange().getValues();
  var out = [];
  for (var i = values.length - 1; i >= 1; i--) {
    var r = values[i];
    if (!r[0]) continue;
    out.push({ orderId: r[0], date: r[1], name: r[2], phone: r[3], city: r[4], address: r[5], items: r[6], total: r[7], payment: r[8], notes: r[9], status: r[10] });
  }
  return out.slice(0, 150);
}
