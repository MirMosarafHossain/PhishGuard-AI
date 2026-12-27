# PhishGuard AI — VS Code Project

A lightweight, browser-based phishing/scam message and QR-code checker, based on the HTML you supplied.

## Run in VS Code

1. Extract this ZIP.
2. Open the `PhishGuard_AI_VSCode` folder in VS Code (`File → Open Folder`).
3. Install the **Live Server** extension (if you do not already have it).
4. Right-click `index.html` → **Open with Live Server**.
5. The app opens in your browser. Internet access is needed for Tailwind CSS, Google Fonts, and the `jsQR` CDN library.

You can also open `index.html` directly in a modern browser. Live Server is recommended.

## Project structure

```text
PhishGuard_AI_VSCode/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── tests/
│   └── TEST_CHECKLIST.md
└── README.md
```

## Included features

- Message/email text analysis with a heuristic risk score
- Sample SMS, WhatsApp, and email scam messages
- QR image upload and local-in-browser QR decoding (using `jsQR`)
- English, বাংলা, and हिन्दी interface labels
- Explainable highlights and detection reasons
- Recent scan history stored in browser `localStorage`
- Animated background

## Important limitations

- Despite the original UI wording, this version is **not a trained AI/ML model**. It uses keyword and URL-pattern rules to calculate a heuristic score. A low score does not prove a message or link is safe.
- It does not visit or reputation-check URLs, query threat-intelligence services, inspect email headers, or contact a bank.
- QR decoding happens in the browser. The decoded text is then analyzed by the same local heuristic rules.
- Tailwind CSS, Google Fonts, and jsQR are loaded from CDNs, so those features need an internet connection.
- Treat every result as a warning signal, not a security guarantee. Do not open suspicious links or share OTPs/passwords.

## Testing

Follow `tests/TEST_CHECKLIST.md` and check the browser console for errors.

## Browser compatibility

Use a current version of Chrome, Edge, or Firefox. The animated background uses the Canvas API.
