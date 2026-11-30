import emailjs from '@emailjs/browser';
import { contactCopy, profile } from '../content/site';

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/** `sent` is a confirmed EmailJS delivery. `draft` only opens the visitor's email app. */
export type Delivery = 'sent' | 'draft' | 'failed';

export interface EmailResult {
  delivery: Delivery;
  message: string;
}

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

function isConfigured(value: string | undefined): value is string {
  return Boolean(value && !value.startsWith('your_'));
}

export function validateContactForm(formData: ContactFormData): {
  isValid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!formData.name.trim()) {
    errors.name = 'Name is required';
  } else if (formData.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters long';
  }

  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!formData.message.trim()) {
    errors.message = 'Message is required';
  } else if (formData.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters long';
  } else if (formData.message.trim().length > 1000) {
    errors.message = 'Message must be less than 1000 characters';
  }

  if (formData.subject.length > 100) {
    errors.subject = 'Subject must be less than 100 characters';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}

function openEmailDraft(formData: ContactFormData): EmailResult {
  const subject = encodeURIComponent(formData.subject || 'Portfolio enquiry');
  const body = encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`,
  );
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  return { delivery: 'draft', message: contactCopy.draft };
}

export async function sendContactEmail(formData: ContactFormData): Promise<EmailResult> {
  if (!isConfigured(serviceId) || !isConfigured(templateId) || !isConfigured(publicKey)) {
    return openEmailDraft(formData);
  }

  try {
    const response = await emailjs.send(
      serviceId,
      templateId,
      {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject || 'Portfolio enquiry',
        message: formData.message,
        to_email: profile.email,
        reply_to: formData.email,
      },
      { publicKey },
    );

    if (response.status === 200) {
      return { delivery: 'sent', message: contactCopy.sent };
    }
  } catch (error) {
    console.error('EmailJS send failed', error);
  }

  return openEmailDraft(formData);
}
