export const FIRST_FISH_MAX_HP = 5;
export const SECOND_FISH_MAX_HP = 4;

export const orgProtections = [
  'Use anti-phishing DNS resolvers (e.g., CIRA Canadian Shield) and DMARC/DKIM/SPF email authentication.',
  'Enforce multi-factor authentication (MFA) on all accounts and keep systems patched and backed up.',
  'Block known malicious domains, IPs, and file types, and maintain an updated incident response plan.',
  'Set clear internal procedures for employees to verify and report suspicious messages.',
];

export const employeeProtections = [
  'Stay calm and watch for fake urgency — never send sensitive information by email or text.',
  'Avoid clicking suspicious links, scanning unknown QR codes, or replying to unexpected texts.',
  'Verify requests through a separate trusted channel (call your bank directly or use the official website).',
  'Enable spam filters and avoid SMS or flash-call MFA when stronger options are available.',
];

export const trainingProtections = [
  'Train employees regularly on privacy and social engineering signs to prevent leaks and infections.',
  'Run internal phishing simulations so staff can practice spotting and reporting attacks safely.',
  'Work with telecom providers to block smishing and vishing attempts before they reach users.',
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
