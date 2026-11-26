export const FIRST_FISH_MAX_HP = 5;
export const SECOND_FISH_MAX_HP = 4;

export const orgProtections = [
  'using trusted anti-phishing technology, such as the Canadian Internet Registration Authority (CIRA) Canadian Shield DNS resolver',
  'using anti-phishing software that aligns with the Domain-based Message Authentication, Reporting, and Conformance (DMARC) policy',
  'backing up information so that you have another copy',
  'applying software updates and patches',
  'blocking IP addresses, domain names and file types that are known to be malicious',
  'favouring in-person interactions, using cash and meeting in the office whenever possible; threat actors will try to find ways to avoid in-person interactions',
  'establishing protocols and procedures for your employees to verify and report suspicious communications internally',
  'using multi-factor authentication (MFA) on all systems, especially on shared corporate media accounts',
  'updating your organization’s incident response plan to include steps to take in response to a successful phishing attack',
];

export const employeeProtections = [
  'remaining calm; phishing depends on creating a sense of urgency',
  'avoiding sending sensitive information by email or text',
  'reducing the amount of personal information they post online',
  'enabling a spam blocker in their mobile device application settings',
  'avoiding using any form of simplified contact response, such as clicking on hyperlinks, loading QR codes or replying to suspicious texts',
  'filtering spam emails (unsolicited junk emails sent in bulk)',
];

export const verificationExamples = [
  'if they receive a call from their bank, hanging up and visiting or calling their local branch',
  'if they receive an email from their Internet service provider, contacting the service provider through their web form',
  'if they receive a text from a company or provider on their phone, responding by email from their computer',
];

export const DROWNING_BUBBLES = [
  { id: 1, left: '6%', size: 16, delay: '0s', duration: '2.1s' },
  { id: 2, left: '14%', size: 28, delay: '0.2s', duration: '2.4s' },
  { id: 3, left: '23%', size: 14, delay: '0.45s', duration: '1.9s' },
  { id: 4, left: '34%', size: 36, delay: '0.1s', duration: '2.6s' },
  { id: 5, left: '43%', size: 20, delay: '0.35s', duration: '2.2s' },
  { id: 6, left: '52%', size: 30, delay: '0.15s', duration: '2.5s' },
  { id: 7, left: '61%', size: 18, delay: '0.5s', duration: '2.0s' },
  { id: 8, left: '72%', size: 34, delay: '0.25s', duration: '2.4s' },
  { id: 9, left: '81%', size: 22, delay: '0.05s', duration: '2.1s' },
  { id: 10, left: '90%', size: 26, delay: '0.4s', duration: '2.3s' },
  { id: 11, left: '19%', size: 24, delay: '0.6s', duration: '2.2s' },
  { id: 12, left: '66%', size: 15, delay: '0.55s', duration: '1.85s' },
];

export const SHARD_PIECES = [
  { id: 'head', tx: '145px', ty: '-90px', rot: '56deg', path: 'M135,66 Q165,68 182,82 Q166,98 135,100 Z' },
  { id: 'dorsal', tx: '-20px', ty: '-130px', rot: '-46deg', path: 'M78,62 Q105,16 146,44 L132,64 Z' },
  { id: 'anal', tx: '52px', ty: '122px', rot: '64deg', path: 'M74,98 L138,104 L120,140 Q88,136 74,98 Z' },
  { id: 'tail-top', tx: '-148px', ty: '-78px', rot: '-72deg', path: 'M10,36 L68,78 L34,86 Z' },
  { id: 'tail-btm', tx: '-134px', ty: '102px', rot: '-54deg', path: 'M12,130 L68,90 L38,82 Z' },
  { id: 'core', tx: '-34px', ty: '36px', rot: '38deg', path: 'M68,66 L136,66 L136,100 L68,96 Z' },
];
