## 2024-05-20 - Missing Async States and Accessible Labels
**Learning:** Found that custom async operations (like OCR image processing) lack loading states, leaving users unsure if an action is processing. Also, compact form inputs without visible `<label>` tags are completely unreadable by screen readers without `aria-label` or `id`/`htmlFor` associations.
**Action:** Always add loading states to async interactions (even minor ones) and ensure inputs without visible text labels use `aria-label` for screen reader accessibility.
