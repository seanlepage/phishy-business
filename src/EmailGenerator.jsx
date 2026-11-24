import { useRef, useState } from 'react';
import templates from './emailTemplates.jsx';

const initialDrafts = Object.fromEntries(
  templates.map((template) => [
    template.id,
    Object.fromEntries(template.fields.map((field) => [field.name, field.value])),
  ]),
);

export default function EmailGenerator() {
  const [templateId, setTemplateId] = useState(templates[0].id);
  const [drafts, setDrafts] = useState(initialDrafts);
  const [email, setEmail] = useState(null);
  const [copyMessage, setCopyMessage] = useState('');
  const [emailService, setEmailService] = useState('default');
  const [recipientAddress, setRecipientAddress] = useState('');
  const [composeMessage, setComposeMessage] = useState('');
  const previewRef = useRef(null);
  const template = templates.find((item) => item.id === templateId);
  const fields = drafts[templateId];
  const hasChanges = email && template.fields.some(
    (field) => fields[field.name].trim() !== email.fields[field.name],
  );

  function updateField(event) {
    const { name, value } = event.target;
    setDrafts((previous) => ({
      ...previous,
      [templateId]: { ...previous[templateId], [name]: value },
    }));
  }

  function changeTemplate(event) {
    setTemplateId(event.target.value);
    setEmail(null);
    setCopyMessage('');
    setComposeMessage('');
  }

  function generateEmail(event) {
    event.preventDefault();
    setEmail({
      template,
      fields: Object.fromEntries(Object.entries(fields).map(([name, value]) => [name, value.trim()])),
    });
    setCopyMessage('');
    setComposeMessage('');
  }

  function openDraft(event) {
    event.preventDefault();
    const body = previewRef.current?.querySelector('.email-body')?.innerText;
    if (!email || hasChanges || !body) {
      setComposeMessage('Generate the current email before opening a draft.');
      return;
    }

    const subject = email.template.subject(email.fields);
    const recipient = recipientAddress.trim();
    if (emailService === 'default') {
      const address = encodeURIComponent(recipient).replace('%40', '@');
      const url = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = url;
      return;
    }

    const url = emailService === 'gmail'
      ? new URL('https://mail.google.com/mail/')
      : new URL('https://outlook.live.com/mail/0/deeplink/compose');
    if (emailService === 'gmail') {
      url.searchParams.set('view', 'cm');
      url.searchParams.set('fs', '1');
      url.searchParams.set('su', subject);
    } else {
      url.searchParams.set('subject', subject);
    }
    url.searchParams.set('to', recipient);
    url.searchParams.set('body', body);

    const draftWindow = window.open('', '_blank');
    if (!draftWindow) {
      setComposeMessage('The draft window was blocked. Allow pop-ups and try again.');
      return;
    }
    draftWindow.opener = null;
    draftWindow.location.href = url.toString();
    setComposeMessage('');
  }

  async function copyEmail() {
    const preview = previewRef.current;
    if (!preview) return;

    try {
      if (navigator.clipboard?.write && typeof ClipboardItem !== 'undefined') {
        await navigator.clipboard.write([
          new ClipboardItem({
            'text/html': new Blob([preview.innerHTML], { type: 'text/html' }),
            'text/plain': new Blob([preview.innerText], { type: 'text/plain' }),
          }),
        ]);
        setCopyMessage('Formatted email copied to your clipboard.');
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(preview.innerText);
        setCopyMessage('Copied as plain text; rich-text copying is not supported in this browser.');
      } else {
        setCopyMessage('Clipboard access is unavailable. Select the preview text to copy it.');
      }
    } catch {
      setCopyMessage('Could not copy the email. Select the preview text to copy it.');
    }
  }

  return (
    <section className="content-panel generator" aria-labelledby="page-title">
      <div className="generator-heading">
        <p className="eyebrow">Phishing Email Builder</p>
        <h1 id="page-title">Build a phishing email</h1>
        <p>Choose a scenario and fill in the blanks to see how a phishing message is put together.</p>
      </div>

      <div className="generator-layout">
        <form className="generator-form" onSubmit={generateEmail}>
          <div className="section-heading">
            <span className="step-number">01</span>
            <div>
              <h2>Fill in the blanks</h2>
              <p>Make up the details for your scenario.</p>
            </div>
          </div>

          <div className="form-fields">
            <label>
              Email template
              <select value={templateId} onChange={changeTemplate} aria-describedby="template-description">
                {templates.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
              </select>
            </label>
            <p className="field-hint" id="template-description">{template.description} Drafts are kept when switching templates.</p>
            {template.fields.map((field) => (
              <label key={field.name}>
                {field.label}
                <input
                  name={field.name}
                  value={fields[field.name]}
                  onChange={updateField}
                  required
                  maxLength={120}
                  pattern=".*\S.*"
                  title="Enter at least one non-space character."
                  aria-describedby={field.hint ? `${field.name}-hint` : undefined}
                />
                {field.hint && <span className="field-hint" id={`${field.name}-hint`}>{field.hint}</span>}
              </label>
            ))}
          </div>
          <button className="primary-button" type="submit">Generate email <span aria-hidden="true">→</span></button>
        </form>

        <section className="preview-section" aria-labelledby="preview-title">
          <div className="section-heading">
            <span className="step-number">02</span>
            <div>
              <h2 id="preview-title">Your email preview</h2>
              <p>Spot the warning signs in your message.</p>
            </div>
          </div>

          {email ? (
            <>
              {hasChanges && <p className="preview-notice" role="status">The form has changed. Generate again to update the preview.</p>}
              <div className="email-preview" ref={previewRef}>
                <p className="email-subject"><strong>Subject:</strong> {email.template.subject(email.fields)}</p>
                <div className="email-body">
                  {email.template.body(email.fields)}
                  <p><em>Training simulation — this message is not a real request.</em></p>
                </div>
              </div>
              <button className="secondary-button" type="button" onClick={copyEmail}>Copy email</button>
              <p className="copy-message" role="status">{copyMessage}</p>
            </>
          ) : (
            <div className="empty-preview">
              <span className="mail-icon" aria-hidden="true">✉</span>
              <h3>Your email will appear here</h3>
              <p>Complete the form and select “Generate email” to preview your message.</p>
            </div>
          )}
          <div className="tip">
            <strong>Look for the clues</strong>
            <p>{template.tip}</p>
          </div>
        </section>
      </div>
      <section className="compose-section" aria-labelledby="compose-title">
        <div className="section-heading">
          <span className="step-number">03</span>
          <div>
            <h2 id="compose-title">Open an email draft</h2>
            <p>Choose an email service to open the generated message as a draft. Nothing is sent automatically.</p>
          </div>
        </div>
        <form className="compose-form" onSubmit={openDraft}>
          <div className="form-fields compose-fields">
            <label>
              Email service
              <select value={emailService} onChange={(event) => setEmailService(event.target.value)}>
                <option value="default">Default email app</option>
                <option value="gmail">Gmail</option>
                <option value="outlook">Outlook.com</option>
              </select>
            </label>
            <label>
              Recipient email address (optional)
              <input
                type="email"
                value={recipientAddress}
                onChange={(event) => setRecipientAddress(event.target.value)}
                placeholder="name@example.com"
              />
            </label>
          </div>
          <p className="field-hint compose-hint">
            Drafts open as plain text. To keep the formatting, copy the preview and paste it into your email.
            Only send simulations to participants who have agreed to receive them.
          </p>
          {!email && <p className="preview-notice">Generate an email before opening a draft.</p>}
          {hasChanges && <p className="preview-notice">Generate again to include your latest changes.</p>}
          <button className="primary-button compose-button" type="submit" disabled={!email || hasChanges}>
            Open draft <span aria-hidden="true">→</span>
          </button>
          <p className="copy-message" role="status">{composeMessage}</p>
        </form>
      </section>
    </section>
  );
}
