## 2024-08-15 - [Accessible Icon Buttons]
**Learning:** Icon-only action buttons (like delete) lack screen reader context, focus states, and specific loading state indicators when dealing with lists. Using a global `isPending` state for list items results in all rows being disabled simultaneously.
**Action:** Extract list item rows into their own components to encapsulate individual transition states (`useTransition`). Always add `aria-label` to icon-only buttons, descriptive tooltips/labels (e.g., `Excluir usuário {nome}`), and focus-visible styling for keyboard navigation.
