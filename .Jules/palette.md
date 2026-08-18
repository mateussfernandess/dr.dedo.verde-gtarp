
## 2024-05-24 - Explicit form labels improve screen reader support
**Learning:** Found that the login form relied heavily on placeholders as labels, which is a known accessibility anti-pattern. Placeholders disappear on input and don't provide screen readers with context. Explicit `<label>` elements connected via `htmlFor` significantly improve UX and accessibility for form inputs.
**Action:** Next time when creating or refactoring a form, ensure every input has an explicit `<label>` or `aria-label` associated with it, and focus states are clearly visible for keyboard navigation.
