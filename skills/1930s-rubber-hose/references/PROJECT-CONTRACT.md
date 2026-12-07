# Lemo Film Project Contract

This skill must produce a project compatible with the repository's existing `render-lemo.yml`.

## Required root files

The extracted project directory must contain:
- `TREATMENT.md`
- `STYLE_SLUG`
- `build.sh`
- `index.html`

Set `STYLE_SLUG` to exactly one of:
- `classic-bw`
- `vintage-technicolor`
- `modern-cuphead-inspired`

The current workflow's style handling must be checked before using a new slug. If the style is not present in the Lemo library's `styles/` directory, use the supported custom project path only if its documented project requirements are satisfied. Do not assume an unknown slug is automatically supported.

## Workflow compatibility

The repository workflow currently:
1. downloads and installs Lemo-Opuscar on the GitHub Actions runner;
2. extracts `lemo-film.zip` into the library's film project directory;
3. checks the required root files;
4. uses a style preset if the slug exists, or the custom 3D path only for the explicitly supported `custom-3d-stylized` slug;
5. runs `build.sh`;
6. expects exactly one MP4 in the project root;
7. publishes the MP4 and optional poster, treatment, credits, and subtitles.

Important: The existing workflow does not automatically recognize arbitrary new style slugs. Before using one of the three modes above, verify whether the installed library provides a matching style preset. If not, the film project must use a documented supported custom path, or the workflow must be deliberately extended by the user. Never silently put an unsupported slug in the project and claim it will render.

## Project packaging

- The ZIP must contain `TREATMENT.md`, `STYLE_SLUG`, `build.sh`, and `index.html` at its top level.
- Do not place the project inside an additional enclosing directory in the ZIP.
- Include every required asset and source file.
- Avoid absolute local paths.
- Use exact case-sensitive asset paths.
- `build.sh` must be runnable with `bash ./build.sh`.
- The script must write exactly one final `.mp4` to the project root.
- Optional files may include `poster.jpg`, `CREDITS`, and `.srt` subtitles.

## Important integration warning

The repository's current `render-lemo.yml` supports built-in Lemo styles plus the special `custom-3d-stylized` branch. A new Skill mode name is not itself a renderer capability. The build implementation must use documented APIs and the workflow may need a small explicit routing change if the library has no matching built-in preset.
