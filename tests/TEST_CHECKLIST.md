# Manual Test Checklist

Run the app with VS Code Live Server, then test:

- [ ] Page loads with no red errors in the browser console.
- [ ] EN / বাংলা / हिन्दी buttons change the visible interface labels.
- [ ] Clicking **Test SMS Scam** fills the sample and produces a high-risk result.
- [ ] Clicking **Test WhatsApp Scam** fills the sample and produces a risk result.
- [ ] Clicking **Test Email Scam** fills the sample and produces a risk result.
- [ ] An empty message shows a prompt instead of crashing.
- [ ] A plain message with no matching keywords produces a low score (this is not proof of safety).
- [ ] A message containing `http://`, a shortened URL, or a suspicious TLD increases the score.
- [ ] Upload a clear QR-code image; decoded content appears and is analyzed.
- [ ] Upload a non-QR image; a “No readable QR code” message appears.
- [ ] Refresh the page; recent scan history remains.
- [ ] Click **Clear History**; the history list becomes empty.

## Security sanity checks

- [ ] Paste HTML-like text such as `<img src=x onerror=alert(1)>`; it should display as text, not execute.
- [ ] Try a malformed `pg_history` value in browser DevTools (`localStorage.setItem('pg_history', '{bad')`) and refresh; the app should recover with an empty history.
