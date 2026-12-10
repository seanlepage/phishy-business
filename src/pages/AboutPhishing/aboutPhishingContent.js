export const MAX_DEPTH_METRES = 10900;

export const DEPTH_ZONES = [
  { key: 'sunlight', name: 'Sunlight zone', range: '0 – 200 m', endsAt: 0.16 },
  { key: 'twilight', name: 'Twilight zone', range: '200 – 1,000 m', endsAt: 0.38 },
  { key: 'midnight', name: 'Midnight zone', range: '1,000 – 4,000 m', endsAt: 0.62 },
  { key: 'abyssal', name: 'Abyssal zone', range: '4,000 – 6,000 m', endsAt: 0.84 },
  { key: 'hadal', name: 'Hadal zone', range: '6,000 – 10,900 m', endsAt: 1 },
];

export const MARINE_SNOW = [
  { id: 1, left: '5%', size: 3, drift: '20px', delay: '0s', duration: '13s' },
  { id: 2, left: '12%', size: 2, drift: '-14px', delay: '1.4s', duration: '17s' },
  { id: 3, left: '18%', size: 4, drift: '26px', delay: '0.6s', duration: '15s' },
  { id: 4, left: '24%', size: 2, drift: '-22px', delay: '2.2s', duration: '19s' },
  { id: 5, left: '31%', size: 3, drift: '12px', delay: '3.1s', duration: '14s' },
  { id: 6, left: '37%', size: 5, drift: '-18px', delay: '0.9s', duration: '21s' },
  { id: 7, left: '43%', size: 2, drift: '24px', delay: '2.7s', duration: '16s' },
  { id: 8, left: '49%', size: 3, drift: '-10px', delay: '1.8s', duration: '18s' },
  { id: 9, left: '55%', size: 2, drift: '16px', delay: '0.3s', duration: '12s' },
  { id: 10, left: '61%', size: 4, drift: '-26px', delay: '3.6s', duration: '20s' },
  { id: 11, left: '67%', size: 3, drift: '10px', delay: '1.1s', duration: '15s' },
  { id: 12, left: '73%', size: 2, drift: '-16px', delay: '2.4s', duration: '17s' },
  { id: 13, left: '79%', size: 5, drift: '22px', delay: '0.45s', duration: '22s' },
  { id: 14, left: '85%', size: 3, drift: '-12px', delay: '3.3s', duration: '14s' },
  { id: 15, left: '91%', size: 2, drift: '18px', delay: '1.6s', duration: '19s' },
  { id: 16, left: '96%', size: 4, drift: '-20px', delay: '2.9s', duration: '16s' },
  { id: 17, left: '9%', size: 2, drift: '14px', delay: '4.2s', duration: '23s' },
  { id: 18, left: '28%', size: 3, drift: '-24px', delay: '5.1s', duration: '18s' },
  { id: 19, left: '52%', size: 2, drift: '12px', delay: '4.7s', duration: '15s' },
  { id: 20, left: '88%', size: 3, drift: '-18px', delay: '5.6s', duration: '21s' },
];

export const phishingForms = [
  {
    id: 'email',
    name: 'Email phishing',
    text: 'Bulk messages posing as a bank, a delivery company, or a workplace tool everyone already uses.',
  },
  {
    id: 'spear',
    name: 'Spear phishing',
    text: 'Researched and personal. The sender knows your role, a project you are on, or your manager’s name.',
  },
  {
    id: 'smishing',
    name: 'Smishing',
    text: 'Text messages with a shortened link and a reason to tap now: a parcel, an unpaid toll, a bank alert.',
  },
  {
    id: 'vishing',
    name: 'Vishing',
    text: 'Phone calls with a spoofed caller ID, often reading a script that walks you into giving a code.',
  },
  {
    id: 'clone',
    name: 'Clone phishing',
    text: 'A real message you already received, resent from a lookalike address with the links swapped.',
  },
  {
    id: 'angler',
    name: 'Angler phishing',
    text: 'A fake support account that replies the moment you complain about a company in public.',
  },
];

export const hookSteps = [
  {
    id: 'lure',
    title: 'The lure',
    text: 'Something you want or need: a refund, a missed delivery, a shared document, an account about to close.',
  },
  {
    id: 'pressure',
    title: 'The pressure',
    text: 'A deadline or a threat. Urgency is there to stop you from reading carefully or asking anyone.',
  },
  {
    id: 'link',
    title: 'The link',
    text: 'The text says one thing and the address says another. Hover or long-press before you trust it.',
  },
  {
    id: 'ask',
    title: 'The ask',
    text: 'A password, a one-time code, a card number, a gift card, or an attachment you are told to enable.',
  },
];

export const redFlags = [
  'Urgency with a deadline: “your account will be closed in 24 hours”.',
  'The sender address does not match the name shown to you.',
  'Link text differs from the real address behind it.',
  'Unexpected attachments, especially archives or documents that ask you to enable content.',
  'Anyone asking for your password, a one-time MFA code, gift cards, or cryptocurrency.',
  'A domain that is one character off — an “rn” where an “m” should be.',
  'A greeting that is generic when the company usually knows your name.',
  'A login page that arrived by email instead of you typing the address yourself.',
];

export const persuasionLevers = [
  {
    id: 'authority',
    name: 'Authority',
    text: 'A message from “the bank”, “IT”, or “head office” feels like it should be obeyed.',
  },
  {
    id: 'urgency',
    name: 'Urgency',
    text: 'A countdown narrows attention until checking the details feels optional.',
  },
  {
    id: 'familiarity',
    name: 'Familiarity',
    text: 'Real logos, real colours, and a real message thread make a fake feel routine.',
  },
  {
    id: 'reward',
    name: 'Reward and fear',
    text: 'A payout or a loss is dangled in front of you, so the decision feels bigger than a click.',
  },
];

export const afterTheClick = [
  'Disconnect from the network if you opened an attachment or installed something.',
  'Change the password for the account involved, from a different trusted device.',
  'Tell your IT or security team straight away. Speed matters more than embarrassment.',
  'Check for new sign-ins, forwarding rules, and payment changes on the account.',
  'Report the message to your provider and to the Canadian Anti-Fraud Centre.',
];

export const depthResources = [
  {
    label: 'Email security best practices (ITSM.60.002)',
    href: 'https://www.cyber.gc.ca/en/guidance/email-security-best-practices-itsm60002',
  },
  {
    label: 'Recognize and avoid phishing attacks (ITSAP.00.101)',
    href: 'https://www.cyber.gc.ca/en/guidance/dont-take-bait-recognize-and-avoid-phishing-attacks',
  },
  {
    label: 'Spotting malicious email messages (ITSAP.00.100)',
    href: 'https://www.cyber.gc.ca/en/guidance/spotting-malicious-email-messages-itsap00100',
  },
];
