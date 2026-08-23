## 2024-05-18 - Form Accessibility: Relying on Placeholders
**Learning:** The login form relied solely on placeholders for input labels, which is a common accessibility anti-pattern. Placeholders disappear when text is entered and often lack sufficient color contrast for screen readers and low-vision users.
**Action:** Always pair inputs with explicit `<label>` elements connected via `htmlFor`. Additionally, ensure visible focus rings (`focus:ring-2`) and clear disabled states for buttons to improve the overall keyboard navigation and screen reader experience.
