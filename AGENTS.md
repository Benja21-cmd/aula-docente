## Content architecture
- Resolve study areas and questions through `src/data/catalog.ts` by specialty; unavailable specialties return empty collections to prevent cross-specialty material leakage.
- Preserve specialty selection through validated optional search parameters on study, library, practice and exam routes; library links include the exact area and card so reading opens the selected resource.
- Keep the specialty directory in its index leaf and its detail page nested under an Outlet-only layout so every specialty has a shareable page.
