import { useState, type FormEvent } from 'react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { contactCopy, profile } from '../content/site';
import { sendContactEmail, validateContactForm, type ContactFormData, type Delivery } from '../services/emailService';

const emptyForm: ContactFormData = { name: '', email: '', subject: '', message: '' };

const contactFields = [
  { id: 'name', label: 'Name', type: 'text', autoComplete: 'name', required: true },
  { id: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { id: 'subject', label: 'Subject (optional)', type: 'text', autoComplete: 'off', required: false },
] as const;

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [delivery, setDelivery] = useState<Delivery | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validation = validateContactForm(formData);
    setErrors(validation.errors);
    setDelivery(null);
    setStatusMessage('');
    if (!validation.isValid) {
      const firstInvalidField = Object.keys(validation.errors)[0];
      document.getElementById(firstInvalidField)?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await sendContactEmail(formData);
      setDelivery(result.delivery);
      setStatusMessage(result.message);
      if (result.delivery === 'sent') setFormData(emptyForm);
    } catch {
      setDelivery('failed');
      setStatusMessage(contactCopy.unavailable);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderInput = ({ id, label, type, autoComplete, required }: (typeof contactFields)[number]) => (
    <div key={id}>
      <label htmlFor={id} className="mb-1.5 block font-semibold">{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        value={formData[id]}
        onChange={(event) => setFormData((current) => ({ ...current, [id]: event.target.value }))}
        aria-invalid={Boolean(errors[id])}
        aria-describedby={errors[id] ? id + '-error' : undefined}
        className="contact-field"
      />
      {errors[id] && <p id={id + '-error'} className="contact-error mt-1 text-sm">{errors[id]}</p>}
    </div>
  );

  return (
    <section id="contact" className="section-pad contact-section" aria-labelledby="contact-title">
      <div className="page-shell split-layout">
        <div>
          <h2 id="contact-title" className="section-title">{contactCopy.heading}</h2>
          <p className="section-copy">{contactCopy.intro}</p>
          <ul className="contact-details">
            <li><a className="text-link" href={'mailto:' + profile.email}><Mail size={18} aria-hidden="true" /> {profile.email}</a></li>
            <li><a className="text-link" href={profile.phoneHref}><Phone size={18} aria-hidden="true" /> {profile.phone}</a></li>
            <li className="flex flex-wrap gap-5">
              <a className="text-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} aria-hidden="true" /> GitHub</a>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} aria-hidden="true" /> LinkedIn</a>
            </li>
          </ul>
        </div>
        <form onSubmit={handleSubmit} noValidate className="info-panel contact-form">
          <div className="contact-pair">{contactFields.slice(0, 2).map(renderInput)}</div>
          {renderInput(contactFields[2])}
          <div>
            <label htmlFor="message" className="mb-1.5 block font-semibold">Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={formData.message}
              onChange={(event) => setFormData((current) => ({ ...current, message: event.target.value }))}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
              className="contact-field"
            />
            {errors.message && <p id="message-error" className="contact-error mt-1 text-sm">{errors.message}</p>}
          </div>
          <button type="submit" disabled={isSubmitting} className="button button-primary disabled:cursor-wait disabled:opacity-70">
            {isSubmitting ? 'Sending…' : 'Send message'}
          </button>
          <p role="status" className={delivery === 'failed' ? 'contact-error' : undefined} hidden={!statusMessage}>
            {statusMessage}
          </p>
        </form>
      </div>
    </section>
  );
}
