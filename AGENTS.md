## Content architecture
- Resolve study areas and questions through `src/data/catalog.ts` by specialty; unavailable specialties return empty collections to prevent cross-specialty material leakage.
- Preserve specialty selection through validated optional search parameters on study, library, practice and exam routes; library links include the exact area and card so reading opens the selected resource.
- Keep the specialty directory in its index leaf and its detail page nested under an Outlet-only layout so every specialty has a shareable page.
- Questions come from `src/data/bank.ts` (real ECEP bank), study cards from `src/data/ecep/study.ts`, axes from `src/data/ecep/areas.ts`; never hard-code sample content in routes. Progress lives only in `src/lib/progress.ts`.
- `x: 1` questions never count toward score or practice; keep `PUNTUABLES` as the source for any scored flow.
- Mobile first: every screen must work at 390 px with the bottom tab bar, and images from exams must stay tappable to enlarge.

