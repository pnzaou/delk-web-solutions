import type { ContactDictionary } from "@/i18n/types";

export const contact: ContactDictionary = {
  eyebrow: "Contact",
  title: "Let's talk about your project",
  description:
    "Got an idea? Let's discuss it together and find the best way to bring it to life.",
  emailLabel: "Email",
  addressLabel: "Address",
  address: "Pointe-Noire, Republic of the Congo",
  form: {
    name: { label: "Name", placeholder: "Your name" },
    email: { label: "Email", placeholder: "your@email.com" },
    subject: { label: "Subject", placeholder: "What your message is about" },
    message: { label: "Message", placeholder: "Tell us about your project..." },
    honeypot: "Do not fill in",
    success: "Thank you! Your message has been sent.",
    messages: {
      submit: "Send the message",
      submitting: "Sending...",
      errors: {
        nameShort: "Please enter your name (2 characters minimum).",
        nameLong: "The name is limited to 100 characters.",
        emailInvalid: "Please enter a valid e-mail address.",
        emailLong: "The e-mail address is limited to 255 characters.",
        subjectShort: "Please enter the subject of your message.",
        subjectLong: "The subject is limited to 150 characters.",
        messageShort: "Describe your project in a few words (10 characters minimum).",
        messageLong: "The message is limited to 2,000 characters.",
        network: "Your message could not be sent. Please try again in a moment.",
      },
    },
  },
};
