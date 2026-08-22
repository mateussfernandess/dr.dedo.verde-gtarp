## 2026-08-22 - Login Form Accessibility Improvement
**Learning:** Missing label elements on form inputs significantly hinder screen reader support and reduce the clickable area. Adding role='alert' to error messages ensures they are immediately announced. Proper focus and hover states are crucial for keyboard navigation visibility.
**Action:** Always wrap inputs with labels or use htmlFor, ensure interactive elements have clear visual states, and add ARIA roles to dynamic alerts.
