export const trainingUrl = 'https://seanlepage.github.io/phishy-business/?from=email';

const templates = [
  {
    id: 'account',
    title: 'Account alert',
    description: 'An urgent warning about an account problem.',
    fields: [
      { name: 'recipient', label: 'Recipient name', value: 'Alex' },
      { name: 'organization', label: 'Organization being impersonated', value: 'Campus IT' },
      { name: 'issue', label: 'Made-up problem', value: 'unusual activity on your account', hint: 'Describe the problem, without a period.' },
      { name: 'action', label: 'Requested action', value: 'review your account details', hint: 'Start with a verb, such as “review”.' },
      { name: 'deadline', label: 'Urgent deadline', value: 'the end of the day' },
      { name: 'sender', label: 'Sender name', value: 'The Campus IT Team' },
    ],
    subject: (fields) => `Action required: ${fields.organization} account notice`,
    body: (fields) => (
      <>
        <p>Hello {fields.recipient},</p>
        <p>We are contacting you from <strong>{fields.organization}</strong> about {fields.issue}.</p>
        <p>To avoid an interruption, please <a href={trainingUrl}><strong>{fields.action}</strong></a> by <strong>{fields.deadline}</strong>.</p>
        <p>Thank you,<br />{fields.sender}</p>
      </>
    ),
    tip: 'Unexpected account warnings and pressure to act quickly are common phishing red flags.',
  },
  {
    id: 'delivery',
    title: 'Delivery problem',
    description: 'A supposed delivery needs attention.',
    fields: [
      { name: 'recipient', label: 'Recipient name', value: 'Alex' },
      { name: 'organization', label: 'Delivery company being impersonated', value: 'Campus Delivery' },
      { name: 'item', label: 'Item being delivered', value: 'a package' },
      { name: 'problem', label: 'Delivery problem', value: 'the delivery address is incomplete', hint: 'Write a short statement, without a period.' },
      { name: 'action', label: 'Requested action', value: 'confirm your delivery information', hint: 'Start with a verb, such as “confirm”.' },
      { name: 'deadline', label: 'Urgent deadline', value: 'tomorrow' },
      { name: 'sender', label: 'Sender name', value: 'Delivery Support' },
    ],
    subject: (fields) => `Delivery update from ${fields.organization}`,
    body: (fields) => (
      <>
        <p>Hi {fields.recipient},</p>
        <p><strong>{fields.organization}</strong> says {fields.item} is waiting for delivery. Unfortunately, {fields.problem}.</p>
        <p>Before <strong>{fields.deadline}</strong>, please <a href={trainingUrl}><strong>{fields.action}</strong></a> so the delivery can proceed.</p>
        <p>Regards,<br />{fields.sender}</p>
      </>
    ),
    tip: 'Unexpected delivery notices and requests to update personal information deserve a closer look.',
  },
  {
    id: 'reward',
    title: 'Reward offer',
    description: 'An unexpected reward creates a sense of urgency.',
    fields: [
      { name: 'recipient', label: 'Recipient name', value: 'Alex' },
      { name: 'organization', label: 'Organization being impersonated', value: 'Campus Rewards' },
      { name: 'reward', label: 'Supposed reward', value: 'a bookstore gift card' },
      { name: 'action', label: 'Requested action', value: 'confirm your details', hint: 'Start with a verb, such as “confirm”.' },
      { name: 'deadline', label: 'Urgent deadline', value: 'Friday' },
      { name: 'sender', label: 'Sender name', value: 'The Rewards Team' },
    ],
    subject: (fields) => `A reward from ${fields.organization} awaits`,
    body: (fields) => (
      <>
        <p>Congratulations, {fields.recipient}!</p>
        <p>You have been selected by <strong>{fields.organization}</strong> to receive {fields.reward}.</p>
        <p>Your reward is available until <strong>{fields.deadline}</strong>. To claim it, simply <a href={trainingUrl}><strong>{fields.action}</strong></a>.</p>
        <p>Best wishes,<br />{fields.sender}</p>
      </>
    ),
    tip: 'Unexpected prizes can be used to persuade people to share information or act without checking.',
  },
  {
    id: 'course',
    title: 'Course request',
    description: 'A message impersonating someone involved in a course.',
    fields: [
      { name: 'recipient', label: 'Recipient name', value: 'Alex' },
      { name: 'sender', label: 'Sender name', value: 'Professor Taylor' },
      { name: 'course', label: 'Course name', value: 'Information Security' },
      { name: 'task', label: 'Supposed task', value: 'review the updated course material', hint: 'Start with a verb, such as “review”.' },
      { name: 'deadline', label: 'Urgent deadline', value: 'the next class' },
    ],
    subject: (fields) => `A quick request about ${fields.course}`,
    body: (fields) => (
      <>
        <p>Dear {fields.recipient},</p>
        <p>I need your help with something for <strong>{fields.course}</strong>.</p>
        <p>Could you <a href={trainingUrl}><strong>{fields.task}</strong></a> before <strong>{fields.deadline}</strong>? Please treat this as time-sensitive.</p>
        <p>Thanks,<br />{fields.sender}</p>
      </>
    ),
    tip: 'A familiar name can be impersonated. Verify unusual requests through a trusted channel.',
  },
];

export default templates;
