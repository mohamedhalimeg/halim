# Halim’s Assistant: Safari edition (two-way voice on iPhone)

Same app as the Claude version, but it runs in Safari on its own:
you speak, Safari turns it into text, Claude answers through your own API key,
and your iPhone speaks the answer aloud.

## 1. Create your Claude API key (once)
1. Go to https://console.anthropic.com and sign up.
2. Billing: add credit, and set a monthly spending limit.
3. API Keys → Create Key → copy it (it starts with `sk-ant-`).

## 2. Put the app online with GitHub Pages (once, on a computer)
1. Go to https://github.com and create a free account.
2. Create a new repository, for example `halim`. Choose Public
   (free GitHub Pages needs a public repository; only the app's code is public, never your data or key).
3. Click "uploading an existing file", drag in all files from this folder:
   `index.html`, `manifest.webmanifest`, `apple-touch-icon.png`, `icon-192.png`,
   `icon-512.png`, `icon-maskable-512.png`. Click "Commit changes".
4. Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, folder `/ (root)` → Save.
5. After 1–2 minutes your address appears there: `https://YOUR-NAME.github.io/halim/`

## 3. Set up the iPhone (once)
1. Settings → General → Keyboard → turn on **Enable Dictation**.
2. Open your address in **Safari** → Share → **Add to Home Screen**.
   (The icon opens the app in Safari itself, so the microphone keeps working.)
3. In the app: Settings (gear) → **Claude connection** → paste your key → **Save and test**.
4. Settings → **Voice and connection check** → run the Speaker, Microphone and Claude tests.
   Allow the microphone and speech recognition when Safari asks.

## 4. Move your data from the Claude version
1. In the Claude version (desktop): Settings → **Backup** → a `.json` file is saved.
2. Send the file to your iPhone (AirDrop, email to yourself, or Files).
3. In the Safari edition: Settings → **Restore from a backup file** → choose it → Restore.
Nothing is deleted; items you already have are kept when they are newer.

## Good to know
- Your data is saved on the iPhone only. Use Backup now and then to keep a copy.
- It does not sync live with the Claude version; use Backup and Restore to move data.
- Your API key stays on the phone and is sent only to api.anthropic.com. Remove it any time in Settings → Claude connection.
- Every question costs a small amount on your Anthropic account.
- If a model name stops working, change it in Settings → Claude connection.
