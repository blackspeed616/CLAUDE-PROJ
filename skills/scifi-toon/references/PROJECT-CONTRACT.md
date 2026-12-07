# Project contract — CLAUDE-PROJ / render-lemo.yml

This reference records the contract visible in the user's current `render-lemo.yml`.

## Input

- Repository root input archive: `lemo-film.zip`
- The archive is extracted to `$LIB/films/film-project`.
- Do not put all project files inside an additional `lemo-film/` wrapper directory.

## Required root files inside the archive

| File | Purpose |
|---|---|
| `TREATMENT.md` | Film treatment |
| `STYLE_SLUG` | Exact style folder slug |
| `build.sh` | Build and render entry point |
| `index.html` | Browser-rendered film page |

For this skill, `STYLE_SLUG` must contain `scifi-toon`.

## Optional dependency selector

`LEMO_DEPS` may contain only:
- empty or `core`
- `voice`
- `music`
- `voice,music`
- `music,voice`

The workflow installs voice/music dependencies based on this value.

## Runtime assumptions

The workflow currently provisions:
- Ubuntu 24.04
- Node.js 22
- Python 3.12
- FFmpeg 7+ static build
- Lemo-Opuscar library fetched during the run
- Chromium dependencies through Playwright

The workflow sets `LEMO_ANGLE=swiftshader`.

## Output

`build.sh` must leave exactly one non-empty `.mp4` file in the project root. The workflow validates it with `ffprobe`, copies it to `release/video.mp4`, and publishes the release files.

Do not change the user's existing workflow as part of a film project unless the user explicitly asks.
