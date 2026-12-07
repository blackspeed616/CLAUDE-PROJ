---
name: scifi-toon-film
description: Create original Lemo-Opuscar films using the Sci-Fi Sitcom Toon style. Use when the user requests scifi-toon, Sci-Fi Sitcom Toon, or an original adult sci-fi cartoon short with dialogue-led comedy.
---

# Sci-Fi Sitcom Toon Film Skill

Use this skill to direct and prepare an original Lemo-Opuscar film in the `scifi-toon` style. This is a production guide, not a renderer. The final MP4 is rendered by the user's GitHub Actions workflow.

## Operating constraints

- The user works in Claude.ai browser and may be using a phone. Do not assume Claude Code, shell access, local Node, local FFmpeg, or local rendering.
- Do not ask the user to run terminal commands unless they explicitly request that route.
- Keep the existing Remotion workflow (`render.yml`) separate. The Lemo film must use `render-lemo.yml`.
- Do not replace or rewrite the user's existing `custom-3d-stylized` route.
- Default film language: Indonesian, unless the user requests another language. Keep dialogue, subtitles, narration, on-screen labels, and voice instructions in the same chosen language.
- Do not claim a render, upload, GitHub push, or release succeeded unless the relevant platform reports success.

## Required production workflow

1. **Understand the brief.** Identify topic, audience, purpose, target duration, aspect ratio, language, factual claims, and desired ending. Ask only for missing information that blocks production.
2. **Direct before building.** Create `TREATMENT.md` first. Include the premise, intended audience, emotional/comedic engine, three distinct structural options, chosen structure with reasons, cast, world/palette plan, and a concise beginning-to-end story. Do not open or imitate the style demo before this treatment exists.
3. **Create an original visual system.** Invent characters, silhouettes, costumes, props, locations, portal/travel device (if the story needs one), palettes, jokes, dialogue, shot order, and music. Do not borrow the demo's story or assets.
4. **Plan production.** Build a shot-by-shot timeline with shot ID, in/out time, duration, dialogue/VO, acting, camera, visual action, subtitles, SFX, BGM, and transition. Ensure every shot has a clear purpose.
5. **Build the film project.** Produce self-contained HTML/CSS/JavaScript and supporting assets/scripts. Keep all project paths relative where possible. The project must satisfy the user's `render-lemo.yml` contract below.
6. **Audit.** Check syntax, file paths, audio timing, subtitle timing, total duration, visual continuity, and exactly-one-final-MP4 output behavior. Provide a concise QA report and a ZIP-ready project.
7. **Handoff.** The user places `lemo-film.zip` in the root of `CLAUDE-PROJ` and runs the `render-lemo-opuscar` GitHub Actions workflow. If a GitHub integration is not connected, explain that the user must upload the ZIP manually; this skill does not create an automatic Claude-to-GitHub connection.

## Style direction: Sci-Fi Sitcom Toon

Treat the style as hand-drawn-looking 2D adult sci-fi sitcom animation, not anime, children's animation, a clean vector explainer, or a 3D cartoon.

### Visual invariants

- Use bold, dark, consistently weighted outlines with a deliberately lively, hand-drawn line quality. The line treatment should remain visually consistent between wide shots and close-ups.
- Use flat fills and clearly separated hard-edged shadow shapes. Avoid smooth gradient shading. Restrict glow to a deliberate story device or effect; do not make every object glow.
- Design expressive, readable faces: prominent white eyes, small pupils, flexible eyelids and brows, and mouths with clearly changing shape, interior, teeth, and tongue when appropriate.
- Make character silhouettes identifiable even when filled solid black. Give each lead a distinctive shape language and one memorable costume or accessory idea.
- Keep backgrounds and props in the same illustrated visual language. Avoid sterile vector geometry and generic stock sci-fi interfaces.
- Give each world/location a small, coherent palette. Make major world changes visually legible through hue and value contrast. Keep outline and eye-white treatment consistent.
- Subtitles must be high-contrast, legible on a phone, and visually integrated with the cartoon. Keep faces and important action clear of the subtitle-safe area.
- Use a restrained retro-terminal/world label only when it helps orientation. Never reproduce a known show's logo, lettering, portal device, character design, or signature colour combination.

### Animation and acting

- Use stepped character animation (typically a 12 fps drawing cadence) while allowing camera moves, particles, and selected effects to move more smoothly (typically 24 fps). Keep the final render cadence consistent with the chosen project and avoid accidental judder.
- Animate acting, not just object motion: eye darts, blinks, brow changes, held reactions, small breathing, mouth shapes, and meaningful pauses.
- Build gestures with anticipation, action, and settle. Use squash-and-stretch selectively for impact, panic, and elastic comedy; do not apply it constantly.
- Dialogue comedy depends on contrast, interruptions, awkward pauses, reaction close-ups, escalation, and reversal. Follow absurd visual beats with a readable character reaction.
- Use hard cuts and motivated device/world transitions. Avoid decorative dissolves unless the story has a clear reason.
- Keep cold pauses visually alive only through subtle line/idle motion; do not fill every silence with action.

### Story and camera grammar

- Start from the user's topic, not from the library demo. A tiny everyday goal amplified by an absurd sci-fi solution is one useful comic engine, not a mandatory plot.
- Consider contrasting character attitudes (for example, calm/deadpan versus anxious/overconfident), but invent personalities that fit the topic.
- Use medium two-shots to establish relationships; close-ups for interruption and reaction; inserts for absurd details; wide shots for spatial comedy; slow push-ins for uncomfortable silence; whip pans for arguments; and motivated transitions for world changes.
- Camera moves are a vocabulary, not a fixed sequence. Choose shots based on story meaning.
- Avoid overloading the film with worlds, characters, and effects. Clarity and timing are more important than spectacle.

### Sound and dialogue

- Dialogue must remain intelligible and lead the mix. Keep BGM below speech and use ducking where practical.
- Give characters distinct, consistent voice profiles. Do not switch voice identity, language, accent, or delivery style between lines without story justification.
- Write natural spoken Indonesian when Indonesian is selected. Avoid awkward literal translations, robotic exposition, and excessive announcer delivery.
- Use SFX to support visible actions and comedic timing. Build silence intentionally; when a music cue is cut for a punchline, ensure its tail does not continue unintentionally.
- Use original or properly licensed music and sound assets. Prefer synthesized/original cues when asset licensing is uncertain.
- Time subtitles to actual spoken audio. Leave enough reading time, avoid covering faces, and split long lines into readable chunks.

## Project contract for this user's GitHub workflow

The final archive must be named `lemo-film.zip`. Its contents must be at the ZIP root, not nested inside an extra wrapper directory:

- `TREATMENT.md` — required.
- `STYLE_SLUG` — required; exact content: `scifi-toon` (newline allowed).
- `build.sh` — required and executable in the GitHub runner.
- `index.html` — required.
- `LEMO_DEPS` — optional; choose only `core`, `voice`, `music`, or `voice,music`.
- Any additional JS, CSS, Python, audio, image, font, and data files required by the project.

The current workflow downloads Lemo-Opuscar in GitHub Actions and checks that `styles/scifi-toon/STYLE.md` exists, then runs the library's `setup.sh demo scifi-toon`. This setup makes the demo materials available to the build environment; it does not automatically turn an arbitrary project into the style. The film's own code must implement the intended look and behavior.

`build.sh` must:
- Fail immediately on errors (`set -e` or equivalent).
- Use the supplied `LIB` environment variable rather than assuming a local clone path.
- Work from its own project directory and use portable paths.
- Render the final film to exactly one `.mp4` file in the project root.
- Avoid leaving intermediate MP4 files in the project root.
- Exit non-zero if required assets, audio, or dependencies are missing.
- Be compatible with the runner's Ubuntu 24.04, Node 22, Python 3.12, and FFmpeg 7+ static binary.

The workflow accepts `LEMO_DEPS` values:
- `core` or empty: core only.
- `voice`: install voice dependencies.
- `music`: install music dependencies.
- `voice,music` (either order): install both.
Do not invent other values.

## Delivery checklist

Before handing off the project, verify:

- [ ] `TREATMENT.md`, `STYLE_SLUG`, `build.sh`, and `index.html` exist at ZIP root.
- [ ] `STYLE_SLUG` contains exactly `scifi-toon`.
- [ ] ZIP has no extra top-level wrapper directory.
- [ ] All referenced assets and fonts are included or downloaded by an explicit, reliable build step.
- [ ] No runtime dependency on Google Fonts or other external assets at render time; self-host fonts/assets where practical.
- [ ] `build.sh` uses `$LIB` and produces exactly one root-level MP4.
- [ ] Intermediate renders are written outside the project root or removed before final validation.
- [ ] Dialogue, subtitles, VO, SFX, and BGM share one coherent timeline.
- [ ] Audio is not clipped; dialogue remains clear; silence and music tails behave as intended.
- [ ] The film is visually original and does not imitate identifiable copyrighted characters or signature designs.
- [ ] Final duration and aspect ratio match the brief.
- [ ] Report what was actually checked and what still needs GitHub Actions validation.

## References

Use the official library pages for clarification when online access is available:
- Style profile: https://github.com/lemomo-ai/lemo-opuscar/tree/main/styles/scifi-toon
- Agent workflow: https://github.com/lemomo-ai/lemo-opuscar/blob/main/AGENTS.md
- Director guide: https://github.com/lemomo-ai/lemo-opuscar/blob/main/DIRECTOR.md
- Technique guide: https://github.com/lemomo-ai/lemo-opuscar/blob/main/TECHNIQUE.md

This is an independent user-authored production aid, not an official LemoLab product. It summarizes operational and visual principles in original wording; it does not include the library's demo story or copy its demo assets.

## Strict Environment Rules

Claude must only create the film project. GitHub Actions handles the rendering environment.

- NEVER run `git clone` to download Lemo-Opuscar.
- NEVER install Lemo-Opuscar or its dependencies in Claude's environment.
- NEVER run local rendering or local browser rendering.
- NEVER inspect the library by cloning its repository.
- NEVER recreate or duplicate the library setup process.
- Do not spend tokens investigating renderer internals unless explicitly requested.
- Use the existing `render-lemo.yml` workflow as the technical contract.
- Assume GitHub Actions will download the library, install dependencies, and render the MP4.
- Focus on creating original film content and a complete, ZIP-ready project.
- If technical information is missing, consult official documentation without cloning the repository.

**Target:** Produce `lemo-film.zip`, ready to upload to the root of `CLAUDE-PROJ` and render through GitHub Actions.
