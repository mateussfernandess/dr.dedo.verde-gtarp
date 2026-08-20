## 2024-05-18 - Accessible Icon-only Destructive Actions
**Learning:** Icon-only destructive buttons (like trash cans for delete) often lack screen reader support, focus outlines for keyboard navigation.
**Action:** Always wrap icon-only actions with descriptive `aria-label`s and add hover and focus-visible states. Avoid using global loading variables in mapped collections to disable buttons, as it might block other independent actions.
