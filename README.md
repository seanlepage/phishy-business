# Phishy Business

A security class project about phishing emails: how to spot them, how to protect yourself from them, and a website that builds practice phishing emails.

## Link

[Phishy Business Website](https://seanlepage.github.io/phishy-business/)

## Run Locally

Requires Node.js 22.12 or newer (Node 24 LTS recommended).

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

The home page introduces phishing awareness and links to the email builder,
the protection guide, and the About Phishing section. Existing page links can
also be opened directly.

The normal opening fishing animation can be skipped with **Skip intro** or Escape.
It is automatically omitted when the device requests reduced motion.

### Email Generator

On the Generate Email page, choose an account alert, delivery problem, reward offer,
or course request. Fill in the scenario details and select **Generate email** to create
a formatted training message. Drafts are retained when switching templates; generate
again after editing to update the preview. You can copy the preview as rich text in
supported browsers; otherwise, use the plain-text copy or select the preview manually.
Each template links its requested action to the Phishy Business training site. Plain-text
copies and drafts include the destination URL separately because they cannot retain
hyperlinked text. The link's `from=email` marker shows a training-specific opening
message; it does not identify visitors or record clicks. Visitors who prefer reduced
motion see the message without animation and can dismiss it with **Continue to the site**.
Use generated messages only in classroom simulations with participants' permission.
Select **Need help? Open the flowchart** above the preview to view and scroll through
the email builder flowchart. Close it with **Close** or Escape.

For templates involving an organization, choose a company from the logo picker or
enter a custom organization. The picker fills in the organization name; the sender
name can be edited separately. The selected logo appears in the generated preview
and is included in the rich-text copy. If your email service does not retain the
image when pasting, download the logo and insert it manually.

After generating a message, choose **Default email app**, **Gmail**, or
**Outlook.com** and optionally enter a recipient address to open a prefilled draft.
The draft opens as plain text; paste the copied preview if you want its formatting.
No email is sent automatically.

### About Phishing

The About Phishing page is a scroll-linked dive: as you scroll down, the background
sinks from the sunlit surface through the twilight, midnight, abyssal, and hadal
zones while a depth meter tracks your progress. It covers what phishing is, how a
hook is built, common forms, red flags, and what to do after clicking a bad link.

### Production Build

```sh
npm run build
npm run preview
```

## Deploy to GitHub Pages

In the repository settings, open **Pages** and set the build and deployment
source to **GitHub Actions**. The workflow deploys the site when changes are
pushed to `main`; it can also be started manually from the **Actions** tab.
The workflow builds the site with the repository's Pages path, while local
builds continue to use the root path.

## Resources

- [Email security best practices (ITSM.60.002)](https://www.cyber.gc.ca/en/guidance/email-security-best-practices-itsm60002)
- [Don't take the bait: Recognize and avoid phishing attacks - ITSAP.00.101](https://www.cyber.gc.ca/en/guidance/dont-take-bait-recognize-and-avoid-phishing-attacks)
- [Spotting malicious email messages (ITSAP.00.100)](https://www.cyber.gc.ca/en/guidance/spotting-malicious-email-messages-itsap00100)
- [How to protect against phishing attacks](https://learn.microsoft.com/en-us/defender-endpoint/malware/phishing)
