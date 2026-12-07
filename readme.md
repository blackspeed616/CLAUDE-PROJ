# CLAUDE-PROJ

Repository workflows:

- `.github/workflows/render.yml` — Remotion projects. Keep separate from Lemo.
- `.github/workflows/render-lemo.yml` — Lemo-Opuscar projects uploaded as `lemo-film.zip`.
- `.github/workflows/build-scifi-toon-skill.yml` — packages the reusable `scifi-toon` Skill as a downloadable GitHub Actions artifact.

## Build the scifi-toon Skill

1. Put the Skill source folder at `skills/scifi-toon/`.
2. Put the packaging workflow at `.github/workflows/build-scifi-toon-skill.yml`.
3. Commit and push those files.
4. Open GitHub Actions → `build-scifi-toon-skill` → Run workflow (or push a change under `skills/scifi-toon/`).
5. Download the `scifi-toon-skill` artifact and upload its ZIP in Claude.ai's Skills settings.

## Render a Lemo film

Put `lemo-film.zip` in the repository root and run the `render-lemo-opuscar` workflow. The archive must contain `TREATMENT.md`, `STYLE_SLUG`, `build.sh`, and `index.html` at its root. For this Skill, `STYLE_SLUG` must be `scifi-toon`.

The Remotion workflow and Lemo workflow are intentionally independent.
