# Phishing Attacks
A security class project about Phishing emails. including how to make them, how to protect yourself from them and a website to create phishing emails.

## Website

The website base uses JavaScript, React **19.3.0**, and Vite. It includes a shared
top bar and empty content areas for Generate Email, About Phishing, and How to
Fight. Page selection uses URL hashes and supports browser back/forward navigation.

### Run locally

Use Node.js 22.12 or newer (Node 24 LTS recommended).

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To build and preview the production version:

```sh
npm run build
npm run preview
```

Add page content in `src/App.jsx` and shared styling in `src/styles.css`.
The teal top bar, cream content panel, gray background, and locally bundled Kufam
font follow the [Figma reference](https://www.figma.com/design/WXOpEnnAJmpNLTRKAmWuk4/Untitled?node-id=9-2).

## Recources
- [Email security best practices (ITSM.60.002)](https://www.cyber.gc.ca/en/guidance/email-security-best-practices-itsm60002)
- [Don't take the bait: Recognize and avoid phishing attacks - ITSAP.00.101](https://www.cyber.gc.ca/en/guidance/dont-take-bait-recognize-and-avoid-phishing-attacks)
- [Spotting malicious email messages (ITSAP.00.100)](https://www.cyber.gc.ca/en/guidance/spotting-malicious-email-messages-itsap00100)
- [How to protect against phishing attacks](https://learn.microsoft.com/en-us/defender-endpoint/malware/phishing)
