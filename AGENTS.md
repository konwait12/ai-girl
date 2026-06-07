# AGENTS.md

Before changing this app, read:

- `docs/PRODUCT_ROADMAP.md`

This project is a local-first mobile AI companion app. Keep implementation aligned with the roadmap:

- Do not copy proprietary APK code, assets, names, or exact UI.
- Build our own anime-style mobile app with strong hierarchy.
- Avoid piling every feature into one screen.
- Keep one visible conversation card per character; manage multiple chat archives inside the character's chat detail.
- Put per-chat background settings inside the corresponding chat detail/settings. Global background affects non-chat pages only.
- Group shared memories are scoped per group, not global across all characters.
- User persona must be represented separately from character personas.
- Treat parenthesized user input as action/behavior, not spoken dialogue.
- Prefer structured data, detail pages, and coherent settings over ad hoc buttons.
