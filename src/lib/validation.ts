export interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  service: string;
  details: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export function validateContactForm(
  values: ContactFormValues
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.service.trim()) {
    errors.service = "Please select a service.";
  }

  if (!values.details.trim()) {
    errors.details = "Please share a brief overview of your project.";
  } else if (values.details.trim().length < 15) {
    errors.details =
      "Please include a few more details (at least 15 characters).";
  }

  return errors;
}
