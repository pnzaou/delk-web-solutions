# Project rules

- Use the existing Radix-based UI accordion for expandable section content so keyboard interaction and expanded state remain accessible.
- Decorative background shapes must ignore pointer events so they never block section controls.
- Keep the homepage scroll-to-top control in a separate component with a passive scroll listener and reduced-motion support, so navigation stays lightweight and accessible.
- Handle contact submissions through the `submit-contact` Lovable Cloud function and store them in `contact_submissions`, keeping server-side validation and credentials separate from the public form.
