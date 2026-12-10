import { useRef, useState } from 'react';
import templates, { trainingUrl } from './emailTemplates.jsx';
import FishingGame from './FishingGame.jsx';
import brandLogos from '../../../assets/brand-logos.avif';
import flowchart from '../../../assets/Team1-flowchart.svg';

const companies = [
  'Apple', "McDonald's", 'Starbucks', 'Instagram', 'UPS',
  'LEGO', 'Volkswagen', 'Firefox', 'Chanel', 'Tesla',
  'Snapchat', 'Nestlé', 'KFC', 'Unilever', 'BMW',
  'Warner Bros.', 'Shell', 'Jordan', 'Pepsi', 'Pizza Hut',
];

const logoColumns = [-44, -132, -221, -309, -398];
const logoRows = [-99, -184, -270, -355];

const initialDrafts = Object.fromEntries(
  templates.map((template) => [
    template.id,
    Object.fromEntries(template.fields.map((field) => [field.name, field.value])),
  ]),
);

export default function EmailGenerator() {
  const [templateId, setTemplateId] = useState(templates[0].id);
  const [drafts, setDrafts] = useState(initialDrafts);
  const [selectedCompanies, setSelectedCompanies] = useState({});
  const [email, setEmail] = useState(null);
  const [copyMessage, setCopyMessage] = useState('');
  const [emailService, setEmailService] = useState('default');
  const [recipientAddress, setRecipientAddress] = useState('');
  const [composeMessage, setComposeMessage] = useState('');
  const [generationMessage, setGenerationMessage] = useState('');
  const previewRef = useRef(null);
  const logoSheetRef = useRef(null);
  const flowchartDialogRef = useRef(null);
  const template = templates.find((item) => item.id === templateId);
  const fields = drafts[templateId];
  const selectedCompany = selectedCompanies[templateId] ?? '';
  const companyIndex = companies.indexOf(selectedCompany);
  const hasChanges = email && (
    selectedCompany !== email.company ||
    template.fields.some((field) => fields[field.name].trim() !== email.fields[field.name])
  );

  function updateField(event) {
    const { name, value } = event.target;
    if (name === 'organization') {
      setSelectedCompanies((previous) => ({ ...previous, [templateId]: '' }));
    }
    setDrafts((previous) => ({
      ...previous,
      [templateId]: { ...previous[templateId], [name]: value },
    }));
  }

  function chooseCompany(event) {
    const company = event.target.value;
    setSelectedCompanies((previous) => ({ ...previous, [templateId]: company }));
    if (company) {
      setDrafts((previous) => ({
        ...previous,
        [templateId]: { ...previous[templateId], organization: company },
      }));
    }
  }

  function changeTemplate(event) {
    setTemplateId(event.target.value);
    setEmail(null);
    setCopyMessage('');
    setComposeMessage('');
    setGenerationMessage('');
  }

  function generateEmail(event) {
    event.preventDefault();
    let logo = null;
    if (companyIndex !== -1) {
      const sheet = logoSheetRef.current;
      if (!sheet?.complete || !sheet.naturalWidth) {
        setGenerationMessage('The logo image is not available yet. Check the image file and try again.');
        return;
      }

      try {
        const canvas = document.createElement('canvas');
        canvas.width = 220;
        canvas.height = 220;
        const context = canvas.getContext('2d');
        if (!context) {
          setGenerationMessage('Could not create the company logo. Try another browser.');
          return;
        }
        const scale = sheet.naturalWidth / 512;
        context.drawImage(
          sheet,
          -logoColumns[companyIndex % 5] * scale,
          -logoRows[Math.floor(companyIndex / 5)] * scale,
          70 * scale,
          70 * scale,
          0, 0, canvas.width, canvas.height,
        );
        logo = canvas.toDataURL('image/png');
      } catch {
        setGenerationMessage('Could not create the company logo. Check the image file and try again.');
        return;
      }
    }

    setEmail({
      template,
      fields: Object.fromEntries(Object.entries(fields).map(([name, value]) => [name, value.trim()])),
      company: selectedCompany,
      logo,
    });
    setCopyMessage('');
    setComposeMessage('');
    setGenerationMessage('');
  }

  function openDraft(event) {
    event.preventDefault();
    const body = previewRef.current?.querySelector('.email-body')?.innerText;
    if (!email || hasChanges || !body) {
      setComposeMessage('Generate the current email before opening a draft.');
      return;
    }

    const plainBody = `${body}\n\nTraining link: ${trainingUrl}`;
    const subject = email.template.subject(email.fields);
    const recipient = recipientAddress.trim();
    if (emailService === 'default') {
      const address = encodeURIComponent(recipient).replace('%40', '@');
      const url = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainBody)}`;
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
    url.searchParams.set('body', plainBody);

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
            'text/plain': new Blob([`${preview.innerText}\n\nTraining link: ${trainingUrl}`], { type: 'text/plain' }),
          }),
        ]);
        setCopyMessage(email.logo
          ? 'Formatted email copied. If the logo does not paste, download it and insert it manually.'
          : 'Formatted email copied to your clipboard.');
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${preview.innerText}\n\nTraining link: ${trainingUrl}`);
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
          <img ref={logoSheetRef} src={brandLogos} alt="" hidden />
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
            {template.fields.some((field) => field.name === 'organization') ? (
              <>
                <label>
                  Company picker
                  <select value={selectedCompany} onChange={chooseCompany} aria-describedby="company-description">
                    <option value="">Custom organization</option>
                    {companies.map((company) => <option key={company} value={company}>{company}</option>)}
                  </select>
                </label>
                {companyIndex !== -1 && (
                  <div className="selected-company">
                    <span
                      className="company-logo"
                      aria-hidden="true"
                      style={{
                        backgroundImage: `url("${brandLogos}")`,
                        backgroundPosition: `${logoColumns[companyIndex % 5]}px ${logoRows[Math.floor(companyIndex / 5)]}px`,
                      }}
                    />
                    <span>{selectedCompany}</span>
                  </div>
                )}
                <p className="field-hint" id="company-description">
                  Selecting a company fills in the organization name and adds its logo. Edit the sender name separately.
                </p>
              </>
            ) : (
              <p className="field-hint">The course request template impersonates a person rather than a company.</p>
            )}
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
          <p className="copy-message" role="status">{generationMessage}</p>
        </form>

        <section className="preview-section" aria-labelledby="preview-title">
          <button className="preview-help" type="button" onClick={() => flowchartDialogRef.current.showModal()}>
            Need help? Open the flowchart
          </button>
          <div className="section-heading">
            <span className="step-number">02</span>
            <div>
              <h2 id="preview-title">Your email preview</h2>
              <p>Spot the warning signs in your message.</p>
            </div>
          </div>
          <dialog
            className="flowchart-dialog"
            ref={flowchartDialogRef}
            aria-labelledby="flowchart-title"
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.preventDefault();
                flowchartDialogRef.current.close();
              }
            }}
          >
            <div className="flowchart-header">
              <div>
                <h2 id="flowchart-title">Email builder flowchart</h2>
                <p>Scroll down to explore the flowchart.</p>
              </div>
              <form method="dialog">
                <button className="flowchart-close" type="submit">Close</button>
              </form>
            </div>
            <div className="flowchart-scroll" tabIndex={0} role="region" aria-label="Scrollable email builder flowchart">
              <img src={flowchart} alt="Flowchart showing how to build, preview, and open a training email draft." />
            </div>
          </dialog>

          {email ? (
            <>
              {hasChanges && <p className="preview-notice" role="status">The form has changed. Generate again to update the preview.</p>}
              <div className="email-preview" ref={previewRef}>
                <p className="email-subject"><strong>Subject:</strong> {email.template.subject(email.fields)}</p>
                <div className="email-body">
                  {email.logo && <img className="email-logo" src={email.logo} alt={`${email.company} logo`} width="100" height="100" />}
                  {email.template.body(email.fields)}
                  <p><em>Training simulation — this message is not a real request.</em></p>
                </div>
              </div>
              <button className="secondary-button" type="button" onClick={copyEmail}>Copy email</button>
              {email.logo && (
                <a className="download-logo" href={email.logo} download={`${email.company}-logo.png`}>Download logo</a>
              )}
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
            Drafts open as plain text. Copy and paste the preview to keep formatting; if the logo does not paste, download and insert it.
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
      <FishingGame />
    </section>
  );
}
