# Zitouna Stock – standalone app (v2.16)

This is the stock check app as its own app. It installs on iPhone, iPad, Android and Windows from one link, opens with no internet, and sends every change to the shared stock list once the connection comes back.

Your current stock check on claude.ai is not changed. Keep it as a backup until this one works.

## What is in this folder

| File | What it is |
|---|---|
| `public/index.html` | The app |
| `public/sw.js` | Keeps the app on the device so it opens offline |
| `public/manifest.webmanifest`, `public/icons/` | Name and icon used when it is installed |
| `public/labels.js`, `public/labels.css`, `public/fonts/` | The shelf labels |
| `public/config.js` | Only needed if you host it somewhere other than Firebase. Leave it alone |
| `firestore.rules` | Who is allowed in. **You add your emails here (step 5)** |
| `firebase.json` | Settings used by the publish command |

## Setup (about 30 minutes, once, on your MacBook)

### 1. Create the Firebase project
1. Go to https://console.firebase.google.com and sign in with your Google account.
2. Click **Create a project**. Name it, for example, `zitouna-stock`.
3. You can turn Google Analytics off. Click **Create project**.
4. The free plan ("Spark") is enough. Don't enter a card.

Write down the **Project ID** shown under the name (for example `zitouna-stock-1a2b3`). You need it in step 6.

### 2. Register the web app
1. On the project home page, click the **</>** (Web) icon.
2. Name it `Zitouna Stock` and click **Register app**. You don't need to copy the code it shows. Click **Continue to console**.

### 3. Turn on sign-in and create the accounts
1. In the left menu: **Build › Authentication › Get started**.
2. Under **Sign-in method**, choose **Email/Password**, switch it on and click **Save**.
3. Go to the **Users** tab and click **Add user** twice:
   - **your manager account:** your own email and a password,
   - **the shop account:** the shop phones and tablets sign in with this one, for example `boutique@zitouna-market.tn` with a strong password. It doesn't need to be a real mailbox. Keep the password for yourself.

   Staff don't get their own accounts. They unlock the shop devices with a 4-digit PIN or a badge, which you set up in the app (see "The team" below).

### 4. Create the database
1. In the left menu: **Build › Firestore Database › Create database**.
2. Location: choose a European one, for example **europe-west1 (Belgium)**. It can't be changed later.
3. Choose **Start in production mode** and click **Create**.

### 5. Put your emails in `firestore.rules`
Open `firestore.rules` in TextEdit and change the two lists:

```
function managers() {
  return ['your.email@gmail.com'];
}
function staff() {
  return ['boutique@zitouna-market.tn'];
}
```

- **Managers** see and change cost prices and the stock value, and manage the team.
- **The shop account** can scan, add products (starting stock 0), edit product details and count, but can't change the stock, apply counts, import or delete products, and never receives cost prices.
- Write the emails in lowercase, exactly as you entered them in step 3.

### 6. Publish the app (Terminal)
1. Install Node.js: download the **LTS** installer from https://nodejs.org and run it.
2. Open **Terminal** (Applications › Utilities) and type, pressing Enter after each line:

```
sudo npm install -g firebase-tools
firebase login
```

   The first line asks for your Mac password. The second opens the browser so you can sign in with the same Google account.

3. Type `cd ` (with a space), drag this `zitouna-stock` folder into the Terminal window, then press Enter.
4. Publish, using your Project ID from step 1:

```
firebase deploy --project YOUR-PROJECT-ID
```

When it finishes it shows **Hosting URL: https://YOUR-PROJECT-ID.web.app**. That is the app's link.

### 7. Install it on each device
Open the link once with the internet on. Sign in with **the shop account** on shop devices, and with **your own account** on your phone or MacBook. Then:

- **iPhone / iPad:** in **Safari**, tap Share › **Add to Home Screen**.
- **Android:** in **Chrome**, tap ⋮ › **Install app** (or **Add to Home screen**).
- **Windows:** in **Edge** or **Chrome**, click the install icon at the right of the address bar (or ⋯ › Apps › Install this site as an app).

Open it once from the new icon while still online. From then on it opens with no internet.

### 8. Bring in your products from the current stock check
1. In the current stock check on claude.ai, open **Réglages** and tap **Copier le fichier de stock en texte**.
2. In the new app, signed in as the **owner**, open **Réglages**, paste into the box and tap **Importer le texte collé**.

Products, prices, cost prices and stock come across. **Photos and counts in progress don't**, so finish any count in the old app first.

## The team: PIN and badges

**Adding people** (on your manager account, with the internet on):
1. Open **Réglages › Équipe**.
2. Type the person's name and a 4-digit PIN, then tap **+ Ajouter**.
3. Each person needs a different PIN.

**Badges:**
1. Tap **Badge** next to a person, then **Imprimer**.
2. Print it and stick it on a card. Any barcode scanner or the phone camera can read it.
3. The badge code is shown only at that moment. If a badge is lost, tap **Badge** again: a new one is made and the old one stops working.

**Other changes:** tap **PIN** to change a PIN, or **✕** to remove someone. Shop devices pick up these changes the next time they're online.

**On a shop device:**
- The app opens on **Qui êtes-vous ?**. The person types their PIN on the keypad or scans their badge, and the app opens under their name.
- That name is saved with every delivery, count and new product.
- **Changer d'utilisateur** on the home screen goes back to the PIN screen.
- The device locks by itself after 5 minutes without use. You can change that in **Réglages › Cet appareil** (2, 5, 15 or 30 minutes, or never).
- After 5 wrong tries, the PIN screen waits 30 seconds.
- All of this works offline, because PINs are checked on the device.
- Your own device, signed in with your manager account, doesn't ask for a PIN.

**Good to know:** a PIN is a lock on the shop devices, not a password. The real key is the shop account password, so don't give it out. Cost prices are protected by your manager account and never reach the shop devices, whatever PIN is used. PINs and badges are stored only as fingerprints, never as the codes themselves.

## How offline works

- The dot on the home screen shows the state:
  - green **Synchronisé**: everything has been sent,
  - yellow **Envoi des changements…**: changes are being sent,
  - orange **Hors ligne**: no internet, and changes are kept on the device.
- Everything still works offline: scanning, adding, updating and counting.
- When the internet comes back, the changes are sent by themselves. Nobody has to press anything.
- Deliveries and losses entered on two phones while offline both count: +5 on one phone and +10 on the other gives +15.
- For a count, or an edit to a product's name or price made on two phones while offline, the last change sent wins.
- Reading a barcode from a photo offline works on Android straight away. On iPhone it works once the app has been opened online at least once after installing.

**Careful:**

- Don't **sign out** or **delete the app** while it shows changes waiting (yellow or orange), or those changes are lost.
- The first sign-in on each device needs the internet.

## Publishing a new version later
1. Replace the files in `public/` with the new ones.
2. In `public/sw.js`, change the line `const VERSION = "zitouna-stock-v2.16";` to a new number, for example `v2.16.1`.
3. Run `firebase deploy --project YOUR-PROJECT-ID` again.

Devices pick up the new version the next time they open the app online. It may take two openings.

## Adding or removing people
- **Staff:** add or remove them in the app, under **Réglages › Équipe**. Nothing to do in Firebase.
- **Another manager:** create their account in **Authentication › Users**, add their email to `managers()` in `firestore.rules`, then run `firebase deploy --project YOUR-PROJECT-ID`. You can also paste the rules straight into **Firestore Database › Rules** in the console and click **Publish**.
- **If the shop account password leaks:** change it in **Authentication › Users**, then sign the shop devices in again.

## Cost
The free Firebase plan covers a shop this size: up to 50,000 reads and 20,000 writes per day, plus 1 GB of data. You don't need to add a card.

## What's new in v2.32

- Bread and groceries get their own picture from their name, in French, Arabic or English (tabouna, mlawi, couscous, eggs, milk…), the same as on the till.

## What's new in v2.31

- Takings: the quick deliveries taken in at the till (bread, eggs...), with who, when and what was paid from the drawer. Needs a till 9.4 or later.

## What's new in v2.30

- Menu > Sales, owner only. Takings: any day's total, cash, card, credit, meal vouchers, by cashier and by till, and the cash counted at each closing. Alerts: items taken off or lowered before paying, cleared baskets, cancelled sales and cash differences, over 1, 7 or 30 days, with a count per person and a number on the menu button for new ones.
- Needs a till 8.2 or later linked to Firebase, and the rules of 29 December 2026 or later (no change to the rules in this version). Days follow the shop's time zone (`zone` in `public/config.js`).

## What's new in v2.29

- Copyright line on the sign-in page and at the bottom of the settings.
- The shop's name and logo are a setting (Settings > The shop, owner only) shared with the till and the customers' app through `settings/shop`. They show on the sign-in, PIN and main pages, the badges, the shopping lists and new posters.
- For another shop's copy: change `public/config.js` (Firebase project, name) and `public/manifest.webmanifest` and `public/icons` (name and icon on the phone).

## What's new in v2.28

- One product, one number: saving a label or card links it to the product with that number, or offers to add the product (stock 0). With no number, the lowest free one is taken (1, 2, 3...), as the till does for products without a barcode. A label never changes a product.
- Labels made earlier show "Not linked to a product yet" with a button to link them.

## What's new in v2.27

- A home button at the top of every page.
- Fix: "back" went round in circles between the menu and the shelf labels page.

## What's new in v2.26

- A deal can be switched on, changed and stopped at the till from its label, card or poster (owner only), with optional dates. It is written to `settings/promos`, the list the till already reads (till 6.0 and later), one deal per product (`lab-<barcode>`). Mix & match takes several products.
- Percentage deals are rounded like the till does, so the label and the till always show the same price.
- The "price has changed" note says so when it is the way of selling (kilo or piece) that changed.

## What's new in v2.25

- The settings gear is on the owner's home screen too, in the top corner (it also stays in the menu).

## What's new in v2.24

- Posters and banners on the shelf labels page: A4 to A0, banners from 1 × 0.5 m to 2 × 1 m, or any size up to 5 m. The PDF is at real size, the letters are outlines (sharp at any size) and the big sizes have 3 mm of bleed for the print shop.
- For posters and promo cards: a photo (move it with a finger, resize it, remove a plain background), ready-made headlines in French and Arabic, a message, a burst or round shape behind the price, two layouts and ready-made colours. A photo too small for the size chosen is pointed out.
- New on labels, cards and posters: "3 for the price of 2" and "any mix from the range" (mix & match).
- Publish the new `firestore.rules` to keep photos (`labels/{id}/pics`). Until then a poster is saved without its photo.

## What's new in v2.23

- Promo cards: half an A4 sheet, on the shelf labels page. The deal in a big coloured half, the product's name in the other. Two cards per sheet, one cut down the middle. Every kind of deal works, and a saved label can be turned into a card (Size and layout).

## What's new in v2.22

- A sound for new messages while the app is open (Settings > This device): five tones or none, chosen on each device. Android phones also vibrate.

## What's new in v2.21

- Deputies. In Settings > Team, the owner marks someone as deputy and opens the buttons one by one: change the stock, approve new products, create and edit shelf labels. All off at the start. A deputy uses their own PIN and never sees cost prices, the stock value, the team or "Fresh start".
- Publish the new `firestore.rules`: until then Firebase refuses a deputy's changes. The shop's devices share one account, so Firebase knows that some deputy has a permission and the app checks which person it is.

## What's new in v2.20

- The PIN screen has two buttons, "Manager" (sign-in page) and "Deputy" (own PIN). A deputy has the same access as other staff for now.

## What's new in v2.19

- The PIN screen ("Who are you?") shows which account is signed in and has a "Sign in as manager" button: it signs the shop account out and opens the sign-in page.

## What's new in v2.18

- Fresh start also clears the customer app's test data: sign-ups, messages and purchases shown to customers.
- `firestore.rules`: the customer app (`members`, `customers/ops`, `cmsgTill`, `cmsgMgr`).

## What's new in v2.17

- **Voice messages in Messages**, up to 30 seconds, for people who would rather not type. Tap the microphone, speak, send. They are kept in the same database (no paid Firebase Storage) and deleted after 30 days.
- **Update the Firebase rules**: publish the whole `firestore.rules` file (new `chatvoice` and `voidvoice` blocks). Without them a voice message is refused.

## What's new in v2.16

- **Fresh start** (owner's menu): clears the test data before the shop opens. Choose what to clear, save a copy, type a word. A linked till (version 6.5) empties its own lists too.
- **Open the shop:** switches clearing off for good, in the app and in the Firebase rules (`settings/live`). It can only be undone in the Firebase console.

## What's new in v2.15

- **New products from the staff wait for the owner's approval:** Menu > New products to approve, with Approve, Edit and Refuse. A red number on the menu button shows how many. Until then staff can count and deliver them, but the till (version 6.4) does not sell them.
- Nicer menu page.
- New Firebase rules: only a manager can remove the waiting mark. Once this version is live on every phone, the rule for adding products can also require the mark.

## What's new in v2.14

- **Messages:** one conversation between the owner and the whole team, from the speech bubble on the home screen. A red number shows what is new. Written offline, a message leaves by itself later. Only the owner can delete one.
- Needs the new Firebase rules (`chat`). Until they are published the page says so and the rest of the app is unchanged.
- No alert arrives while the app is closed: that needs push notifications, not built yet.

## What's new in v2.13

- Ready for the till (version 6.0): sales made at the till show in each product's history.
- **New Firebase rules** (`firestore.rules`): they add `sales`, `customers` and `voids`. A sale can never be changed. Only a manager can cancel one, or delete it while the till's switch for that is on; a trace always stays. On the shop account, stock, debts and points only move together with a recorded sale.

## What's new in v2.12

- **Deals on shelf labels** (promo style): lower price, % off, several for one price, buy one get one free, buy some get some free, % off the 2nd or 3rd, or your own words. All the numbers can be changed.
- **Your profit on each deal** is shown while you make it, from the product's cost price, with a warning when the deal loses money. Only the manager sees it, and it is never saved in the label.
- The label only shows the deal. The till must be set to charge the same price.
- Same Firebase rules as v2.10.

## What's new in v2.11

- **Print shelf labels on A4.** Choose how many of each label, see the sheets, then create the PDF. Different labels and sizes can go on the same sheet, with cutting guides.
- **Real size.** In the print window choose A4 and "100%" or "Actual size". A line at the bottom of each sheet must measure exactly 50 mm.
- **The shop's phones** get a Print shelf labels button. They can print but not create, change or delete labels, and they are warned when a product's price has changed.
- The PDF is made on the device, so it works offline. Open the labels once with the internet on first.
- Same Firebase rules as v2.10.

## What's new in v2.10

- **Shelf labels** (Menu › Shelf labels, manager only). Make a price label in French and Arabic, filled from a product or typed by hand. Each label is saved on its own and can be edited, duplicated or deleted.
- **Products are never changed.** A label keeps its own price. When the product's price changes, the label says so, and one tap updates it.
- Four styles (simple, promo, by weight, new), your own colours, and sizes from 60 × 26 mm to 190 × 120 mm. The usual size is 80 × 39 mm.
- The code is in `public/labels.js` and `public/labels.css`, and the label fonts are in `public/fonts/`.

**Update the Firebase rules (needed for v2.10):** publish the whole of `firestore.rules` with your own emails in the two lists at the top. Until you do, labels can't be saved. Everything else works as before.

## What's new in v2.9.2

- **The home screen fits the phone without sliding**, and short pages no longer slide for nothing.

## What's new in v2.9.1

- **The app updates itself.** It looks for a new version when it's opened or comes back on screen, and changes over when nothing is being typed or sent. Devices still on an older version need to be closed and reopened once or twice to get this one.

## What's new in v2.9

- **Low stock and shopping lists** (Menu › Low stock and shopping). A new list starts with everything low in stock (5 pieces or 1 kg and under). Change the quantities, add or remove products, then send it to the shop's phones, by WhatsApp, or both.
- **On the shop's phones**, a Shopping list button appears on the home screen while a list is open. The buyer ticks what is bought, and the manager sees who bought what and when.
- **From list to delivery:** one button puts the ticked products into a delivery. Only the supplier, the prices and the invoice photo are left to add.
- The list never shows the stock, values or earlier prices.

**Update the Firebase rules (needed for v2.9):** publish the whole of `firestore.rules` with your own emails in the two lists at the top. It covers every version up to this one. Until you do, only the WhatsApp button works for shopping lists.

## What's new in v2.8

- **A menu at the top of the home screen** (manager only) opens a page with Stock value and Settings, with room for more. Staff keep the settings button.
- No change to the Firebase rules since v2.6.

## What's new in v2.7

- **The stock value has its own page** (manager only): Home › Stock value. It shows the value at cost and at sale price, the possible profit, the value of each family, and the products that still need a cost price. No figures are shown on the home screen any more.
- No change to the Firebase rules since v2.6.

## What's new in v2.6

- **Deliveries.** Staff enter the supplier, who did the buying, the products, quantities and prices paid, and up to 3 photos of the invoice, then send it to the manager. Nothing is added to the stock until the manager approves it.
- **Price rises in red.** The manager's page compares each price with the last delivery (or the cost price if there is none yet). Rises are at the top with a red triangle, the old and new price, and who bought it. One tap sets a new selling price that keeps the same margin, rounded up to 50 millimes.
- **Invoice photo switch** (manager only): **Settings › Deliveries › Invoice photo required**. When it's on, staff can't send a delivery without a photo.
- Staff never see earlier supplier prices.

**Update the Firebase rules (needed for v2.6):** publish the whole of `firestore.rules` with your own emails in the two lists at the top. Until you do, deliveries can't be sent, and what was typed stays on the form.

## What's new in v2.5

- **Staff send their count inside the app**, with **Send to the manager**. Nothing goes through WhatsApp, so no report stays on their phone.
- **A full report page for the manager** (Home › Count reports). Products that don't match are at the top with a red triangle, showing expected, counted and difference, who counted and when. Correct products come below. New reports show a red number on the home screen.
- **WhatsApp, Copy the report and the stock file are now for the manager only.**

**Update the Firebase rules (needed for v2.5):** in the Firebase console, open Firestore Database › Rules, add the `match /reports/{id} { ... }` block from `firestore.rules` in this folder just above `match /costs/{id}`, keep your own emails, and click **Publish**. Until you do, staff see a message that their count was not sent. The counts themselves are still saved, and the manager can open them with **See the full report** on the count page.

## What's new in v2.4

- **Pictures by themselves, as on the till.** A spice without a photo shows a bowl in its own colour; other products show their family's picture. A photo you add always comes first.
- **Send by WhatsApp** on the stock check: opens WhatsApp with the report written, and you choose who gets it. A very long report is shortened, and the full one is copied to paste.
- No change to the Firebase rules since v2.3.

## What's new in v2.3

- **Selling by weight, as on the till (version 1.9 and later).** A product is sold by piece or by weight. Weighed products have a price and a cost per kilo; deliveries, losses and counts are typed in grams or kilos. The stock value, low stock (1 kg), history and reports all follow. Only the manager can switch a product between piece and weight: 20 pieces become 20 kg, so check the stock afterwards.
- **Product families**, the same as on the till. Filter the product list and the count by family. Families made on the till come across with its backup.
- Loading a till backup with weighed products now works. **Don't load one into v2.2 or older:** it would read grams as pieces.

**Update the Firebase rules (for v2.3):** in the Firebase console, open Firestore Database › Rules, replace the `match /products/{id} { ... }` block and add the `match /settings/{id} { ... }` block from `firestore.rules` in this folder, keep your own emails, and click **Publish**. Until you do, the app works, but families made on the till stay on the device that loaded the backup.

## What's new in v2.2

- **History for each product.** Every change is saved with the date and time (to the second) and who made it: product added, details edited (old → new), deliveries, removals, counts, notes, counts applied, imports, deletions. Open it from **History** on a product. Entries can never be changed or deleted, not even by the owner. Each entry also stores Firebase's own time, and the app warns if a phone's clock looks wrong.
- **Only the owner changes stock.** Staff no longer see "Update stock", "Set stock to counted", import or delete. They can still add products (at 0 stock), edit details and count; the owner applies their counts.
- The stock check report shows who counted each difference and when, and the stock file now includes these details.

**Update the Firebase rules (needed for v2.2):** in the Firebase console, open Firestore Database › Rules. Replace only the `match /products/{id} { ... }` block with the one from `firestore.rules` in this folder, keep your own emails, and click **Publish**. Until you do, the app works but history isn't saved, and the server doesn't block staff from changing stock.

## Copyright

Copyright © 2026 Tarek Zakraoui. All rights reserved. No copying, use or resale without his written permission. The Rubik font has its own licence (`public/fonts/OFL.txt`).
