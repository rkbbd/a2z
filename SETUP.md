# Setting up your store

Everything — products, settings, and orders — now lives in a single Google Sheet. The site is just a front end that reads and writes to it through a small Apps Script. Nothing is saved in the browser; refreshing the page always shows exactly what's in the sheet.

## 1. Create the sheet
Go to [sheets.google.com](https://sheets.google.com) and create a new blank spreadsheet. Name it something like "My Store". You don't need to create any tabs yourself — the script creates **Products**, **Settings**, and **Orders** tabs automatically the first time it runs, and seeds the Products tab with 3 sample items and Settings with a default password.

## 2. Add the script
- In the sheet, go to **Extensions → Apps Script**.
- Delete anything in the editor, then paste in the full contents of `orders-script.gs` (included alongside this file).
- Click the **Save** icon.

## 3. Deploy it as a Web App
- Click **Deploy → New deployment**.
- Click the gear icon next to "Select type" and choose **Web app**.
- Set:
  - **Execute as:** Me
  - **Who has access:** Anyone
- Click **Deploy**. The first time, Google will ask you to authorize the script — click through the "Advanced" link if it warns the app is unverified (normal for your own scripts).
- Copy the **Web app URL** it gives you (ends in `/exec`).

This step matters most for fixing "orders not showing up": if **Who has access** isn't set to **Anyone**, requests from the site get redirected to a Google login page instead of running your script, and nothing gets written — but the site wouldn't have been able to tell you that before. It now will (see step 5).

## 4. Connect the site to your sheet
Open `index.html` in a text editor and find this near the top of the `<script>` block:

```js
const CONFIG = {
  APPS_SCRIPT_URL: 'PASTE_YOUR_DEPLOYED_WEB_APP_URL_HERE'
};
```

Replace the placeholder with the Web App URL you copied. Save the file. That's the only manual edit needed — everything else (store name, password, products, orders) is managed from inside the site's Admin panel or directly in the sheet.

## 5. What changed vs. before
- **Real error reporting**: if the site can't reach your sheet — wrong URL, wrong deployment access, script error — you'll now see an actual error message (a banner on the store, or a message in the checkout/admin forms) instead of a silent "success" that didn't really happen.
- **Settings live in the sheet**: store name and admin password are in the **Settings** tab (Key / Value columns) — editable from Admin → Settings, or directly in the sheet.
- **Products live in the sheet**: the **Products** tab is the real catalog. Admin → Products edits it directly.
- **Orders live in the sheet**: every order appears as a new row in **Orders**, with a **Status** column you update yourself (New → Packed → Shipped → Delivered). Admin → Orders shows a live read-only view of this tab.

## 6. Admin password — a note on security
The admin password gate is a light deterrent, not real authentication — there's no server session, just a password check against the Settings tab on each admin action. Don't reuse an important password here. If you need stronger protection later (e.g. only letting specific people publish product changes), that requires a proper login system, which is a bigger addition than this single-file site — let me know if you'd like that built out.

## 7. Adding product images
This site can't store uploaded image files directly — each product needs an image **URL**. Easy ways to get one:
- Upload the photo to Google Drive, share it "Anyone with the link", and use a direct-image link tool, **or**
- Use a free image host (imgbb.com, Cloudinary's free tier), **or**
- Reuse an existing product photo URL you already have.

Paste the link into the **Image URL** field in Admin → Products.

## 8. Redeploying after script changes
If you edit `orders-script.gs` again later, you must create a **new deployment version** (Deploy → Manage deployments → Edit (pencil icon) → Version: New version → Deploy) for the changes to take effect — editing the code alone doesn't update the live URL's behavior. The URL itself normally stays the same across versions, so you usually won't need to update `index.html` again.
