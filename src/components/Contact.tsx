import { useState, type FormEvent } from 'react';
import { contactCopy, profile } from '../content/site';
import {
  sendContactEmail,
  validateContactForm,
  type ContactFormData,
  type Delivery,
} from '../services/emailService';

const emptyForm: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const fieldClass = (invalid: boolean) =>
  `w-full border bg-white px-3 py-3 text-base ${
    invalid ? 'border-red-700' : 'border-line'
  }`;

const Contact = () => {
  const [formData, setFormData] = useState<ContactFormData>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [delivery, setDelivery] = useState<Delivery | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setDelivery(null);
      setStatusMessage('');
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setDelivery(null);
    setStatusMessage('');

    const result = await sendContactEmail(formData);
    setDelivery(result.delivery);
    setStatusMessage(result.message);
    if (result.delivery === 'sent') {
      setFormData(emptyForm);
    }
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto grid max-w-page gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{contactCopy.heading}</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{contactCopy.intro}</p>
          <ul className="mt-8 space-y-3 text-lg">
            <li>
              <a className="font-semibold text-accent underline underline-offset-4" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              <a className="font-semibold text-accent underline underline-offset-4" href={profile.phoneHref}>
                {profile.phone}
              </a>
            </li>
            <li className="flex flex-wrap gap-x-6 gap-y-2">
              <a
                className="font-semibold text-accent underline underline-offset-4"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                {profile.githubLabel}
              </a>
              <a
                className="font-semibold text-accent underline underline-offset-4"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                {profile.linkedinLabel}
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-semibold">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={formData.name}
              onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={fieldClass(Boolean(errors.name))}
            />
            {errors.name && (
              <p id="name-error" className="mt-2 text-sm text-red-800">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={fieldClass(Boolean(errors.email))}
            />
            {errors.email && (
              <p id="email-error" className="mt-2 text-sm text-red-800">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="subject" className="mb-2 block text-sm font-semibold">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={(event) => setFormData((current) => ({ ...current, subject: event.target.value }))}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'subject-error' : undefined}
              className={fieldClass(Boolean(errors.subject))}
            />
            {errors.subject && (
              <p id="subject-error" className="mt-2 text-sm text-red-800">
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-semibold">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={(event) => setFormData((current) => ({ ...current, message: event.target.value }))}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
              className={fieldClass(Boolean(errors.message))}
            />
            {errors.message && (
              <p id="message-error" className="mt-2 text-sm text-red-800">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-accent px-5 py-3 text-base font-semibold text-paper hover:bg-[#16345e] disabled:cursor-wait disabled:opacity-70"
          >
            {isSubmitting ? 'Sending…' : 'Send message'}
          </button>

          {delivery && (
            <p
              role="status"
              className={`text-base ${delivery === 'failed' ? 'text-red-800' : 'text-ink'}`}
            >
              {statusMessage}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
