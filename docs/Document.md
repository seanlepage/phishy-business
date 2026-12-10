# Phishing

## Introduction

A phishing email is a message that pretends to come from someone the recipient trusts, such as a school, bank, delivery company, or coworker. It does not need to break any software. Instead, it borrows trust and adds pressure so that the reader acts before checking.

Phishing is a form of social engineering: the attacker targets the person rather than the computer. A convincing phishing message looks normal, arrives when the reader is busy, and asks for one small action.

## Understanding phishing

### Why phishing works

- **Trust:** The message uses a familiar name, logo, organization, or person.
- **Authority:** It appears to come from a boss, school, bank, or service desk.
- **Urgency:** A short deadline discourages the reader from checking first.
- **Curiosity or fear:** A prize, warning, or private document encourages the reader to open it.
- **Habit:** People receive and answer many messages each day, so one more message may not feel dangerous.

### What the attacker wants

- Sign-in names and passwords.
- Payment card numbers.
- Payments or changes to bank details.
- Verification codes.
- Malware installed on the device.
- Personal details for use in another attack.

### Key terms

- **Phishing:** A fake message designed to make you act.
- **Lure:** The story that motivates the action, such as a parcel or bill.
- **Credential:** A sign-in name and password.
- **Domain:** The part of an address after `@`, such as `school.edu`. In a link, it is the part after `https://`.
- **Display name:** The name shown in an inbox. It is not proof of who sent the message.
- **Two-step verification:** A second proof after a password, such as a code or approval.
- **Malware:** Harmful software that damages a device or steals data.

## Types of phishing

The same trick can be delivered through several channels. The channel or name may change, but the method is similar.

- **Email phishing:** One message sent to many addresses. The generic story is designed to reach anyone who opens it.
- **Spear phishing:** A message written for one person or a small group using gathered details to make the story fit.
- **Smishing:** A lure delivered by text message.
- **Vishing:** A lure delivered by a phone call.
- **Clone phishing:** A copy of a real message that has been resent with the link or attachment replaced.
- **Business email compromise:** A message posing as an executive or supplier to authorize a payment or a change of bank details.
- **Quishing:** A lure hidden in a QR code. It is especially effective on a phone, where the destination address can be difficult to inspect.

## How attackers create a lure

A phishing message is assembled like a piece of writing: the attacker chooses an audience, gathers details, borrows a trusted identity, and creates pressure to act. This process generally follows six steps.

1. **Choose a story that fits the recipient.** A bill, delivery notice, account problem, reward, or request from a professor can all provide a plausible reason to send a message.
2. **Collect believable details.** Names, organizations, courses, and deadlines can be gathered from public social-media profiles, company websites, out-of-office replies, or leaked contact lists.
3. **Borrow a trusted identity.** Attackers copy branding, register look-alike domains, and use a familiar display name to hide the real sender address.
4. **Add pressure.** A deadline, threat of loss, or promise of reward can stop the recipient from checking the sender or link.
5. **Ask for one thing.** The message focuses attention on a single action, such as reviewing account details or confirming delivery information.
6. **Provide a way to capture the response.** The link, attachment, phone number, or reply request collects information that can be used, sold, or reused against the victim.

## Using the message builder

The Generate Email page creates plain-text examples for study and authorized classroom use. It makes no links, sends no attachments, and does not send the generated messages.

### Available scenarios

The builder offers four common scenarios:

| Scenario | Template title | What it pretends to be | Requested action | Pressure used | Clue to spot |
| --- | --- | --- | --- | --- | --- |
| Account alert | `account` | An urgent account problem | Review account details | The end of the day | Unexpected account warnings and pressure to act quickly |
| Delivery problem | `delivery` | A delivery that needs attention | Confirm delivery information | Tomorrow | An unexpected delivery notice requesting personal information |
| Reward offer | `reward` | An unexpected reward | Confirm details | Friday | An unrequested prize asking for information or quick action |
| Course request | `course` | A request involving a course | Review updated course material | The next class | A familiar name or course context used to disguise an unusual request |

These scenarios come from `src/pages/GenerateEmail/emailTemplates.jsx`. When a template is changed, update this table and the template documentation together.

## Recognizing a phishing message

### Check a message in six steps

1. Read the full sender address, not only the display name. On a phone, tap the name to reveal the address.
2. Move the pointer over a link and read the address that appears. Do not rely on the text shown in the link.
3. Compare the domain with the organization's real one. Look at the letters after `@` or `https://`. For example, `school-login.help` is not `school.edu`.
4. Ask whether you expected the message. If not, stop.
5. Do not use any link, phone number, or reply address in the message. Find the contact on the organization's official website.
6. Confirm the request through a trusted channel, such as a phone number you already know.

### Warning signs

No single item below proves that a message is fake, and a careful attacker may avoid many of them. However, two or three warning signs are a reason to stop and verify.

- The message is unexpected, such as an unrequested delivery, warning, or reward.
- It sets a deadline and warns that something will be lost if you do not act now.
- It uses a generic greeting instead of your name.
- The display name is familiar, but the address or domain behind it is not or is slightly misspelled.
- It asks for a password, payment card, verification code, or quick confirmation of personal details.
- Link text says one thing while the real destination is another.
- It contains an attachment you did not request, especially an invoice or "secure document".
- It asks you to keep the request quiet or move to another channel, such as text message or gift cards.
- It asks you to open a QR code and sign in from your phone.
- The writing contains small errors in names, language, or school or organization details.

## What happens after a click

- Stolen sign-in details can be reused on other accounts or sold.
- A downloaded attachment can install malware on the device or on a connected network.
- A fake invoice or bank-detail change can lead to a payment that cannot be reversed.
- A relayed verification code can help an attacker complete a sign-in, even with two-step verification enabled.
- The attacker can read the mailbox, send messages from the account, and reset other passwords.

## Responding to a phishing message

### If you have not acted

1. Do not click, reply, or open any attachment.
2. Verify the message through a separate, trusted channel. Use a phone number from the organization's official website, not the number in the message.
3. Report the message to your IT or security team, then delete it.
4. Keep the message as evidence if you need to report it or lost money.

### If you have acted

1. Change your password and sign out of other sessions.
2. Enable or review two-step verification.
3. Tell IT or security staff straight away.
4. If money left your account, contact your bank immediately. A fast call may stop or reverse the payment.
5. Keep relevant messages and transaction details as evidence.

## Reporting and protection

### Where to report

- Your school or company IT or security team.
- The organization that the message pretends to come from.
- The Canadian Anti-Fraud Centre, for fraud or lost money in Canada.
- Your mail provider, using its "report phishing" feature.

### How to protect yourself

- Turn on two-step verification for important accounts.
- Use a password manager that fills credentials only on the real site.
- Use a different password for each account.
- Keep browsers, phones, and computers updated.
- Never share a verification code. No legitimate support desk asks for it.
- Back up important files.

## Using the builder responsibly

The Generate Email page can support classroom or training simulations when all participants have given their informed consent. It is a study tool, not a sending service. Sending a phishing message to people who have not agreed to take part is an attack, not a lesson.

## Sources

- [Email security best practices (ITSM.60.002)](https://www.cyber.gc.ca/en/guidance/email-security-best-practices-itsm60002)
- [Don't take the bait: Recognize and avoid phishing attacks (ITSAP.00.101)](https://www.cyber.gc.ca/en/guidance/dont-take-bait-recognize-and-avoid-phishing-attacks)
- [Spotting malicious email messages (ITSAP.00.100)](https://www.cyber.gc.ca/en/guidance/spotting-malicious-email-messages-itsap00100)
- [How to protect against phishing attacks](https://learn.microsoft.com/en-us/defender-endpoint/malware/phishing)
