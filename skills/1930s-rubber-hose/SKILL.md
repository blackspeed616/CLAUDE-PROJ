---
name: 1930s-rubber-hose
description: Create original animated films using three configurable rubber-hose cartoon modes: authentic 1930s black-and-white, vintage Technicolor, and modern Cuphead-inspired. Produces Lemo-Opuscar-compatible film projects for GitHub Actions rendering.
---

# 1930s Rubber Hose Animation Skill

## Mission

Create original, coherent animated films using the visual language of early rubber-hose cartoons. Support three selectable modes in one skill:

1. `classic-bw` — monochrome, early-1930s silent-cartoon atmosphere.
2. `vintage-technicolor` — restrained vintage color-cartoon treatment.
3. `modern-cuphead-inspired` — richly designed modern homage to early rubber-hose animation.

Use the selected mode consistently across character design, environments, props, lighting, animation, titles, and post-processing. The modes may be blended only when the user explicitly requests a hybrid.

This skill is a creative-production guide, not a renderer. Produce a complete Lemo-compatible film project and ZIP. GitHub Actions handles dependency installation and rendering.

## Workflow

1. Read the user's story, duration, aspect ratio, language, audience, and requested mode.
2. If no mode is specified, choose the best fit from the brief and state the choice briefly. Do not block production with a long questionnaire.
3. Create a concise treatment, character bible, visual direction, scene plan, audio plan, and QA plan.
4. Build the project using the exact project contract in `references/PROJECT-CONTRACT.md`.
5. Implement original assets and animation. Do not copy protected characters, logos, scenes, or distinctive designs from existing franchises.
6. Run available project-level checks and verify all referenced assets, scene timings, audio paths, and build commands.
7. Package the complete project as `lemo-film.zip`, with required files at the ZIP root.
8. Tell the user to upload `lemo-film.zip` to the root of `CLAUDE-PROJ` and run the existing `render-lemo.yml` workflow.

## Mode selection

### `classic-bw`
- Black, white, and a small range of neutral grays only.
- Simulate aged monochrome film through restrained grain, dust, scratches, gate weave, flicker, and subtle exposure variation.
- Use strong silhouettes, simple painted backgrounds, hand-inked contours, and expressive facial poses.
- Avoid modern glossy gradients, photorealistic materials, and overly clean vector aesthetics.
- The result should evoke the period without pretending to be an authentic historical film.

### `vintage-technicolor`
- Use a controlled vintage palette: warm cream, muted red, teal, mustard, faded blue, and charcoal as appropriate.
- Keep outlines and shapes readable. Use painted or cel-animation-inspired backgrounds.
- Add mild film texture and restrained color variation; do not apply heavy monochrome effects.
- Maintain a cohesive palette across every scene.

### `modern-cuphead-inspired`
- Use an original modern homage to early rubber-hose animation: richer color, detailed painted backgrounds, expressive ink contours, lively props, and polished compositing.
- Preserve the core rubber-hose principles: elastic limbs, readable silhouettes, rhythmic motion, and exaggerated acting.
- Do not reproduce Cuphead characters, bosses, levels, logos, UI, exact compositions, or recognizable copyrighted designs. Make all characters and environments original.
- This mode is a broad stylistic direction, not a request to imitate a specific copyrighted asset.

## Character design rules

- Build original characters from clear, readable silhouettes and a small set of repeatable shapes.
- Use flexible tube-like arms and legs, simplified hands and shoes, and elastic posing.
- Eyes may use pie-cut or similarly simplified vintage-cartoon construction when appropriate to the selected mode.
- Give each character a distinct silhouette, proportions, movement rhythm, and facial vocabulary.
- Define front, side, three-quarter, and key expression views before animation.
- Maintain consistent head size, eye placement, limb thickness, glove/shoe design, and color values across shots.
- Avoid character redesign between scenes unless the story explicitly calls for a transformation.
- Do not make every character a copy of the same round-headed mascot.

## Animation principles

Use animation principles deliberately:
- squash and stretch while preserving volume and recognizable proportions;
- anticipation before major actions;
- clear follow-through and overlapping action;
- arcs rather than mechanical straight-line movement;
- staged poses and readable silhouettes;
- rhythmic cycles for walking, running, bouncing, and idle motion;
- facial poses that communicate emotion clearly;
- controlled secondary motion in ears, tails, clothing, props, and flexible limbs.

Rubber-hose limbs should feel flexible, not like rigid pipes or disconnected noodles. Keep joints visually coherent. Use held poses and intentional timing rather than moving everything constantly.

## Film direction

- Every scene must advance the story, reveal character, or deliver a visual joke.
- Prefer visual storytelling and physical comedy over explanatory dialogue.
- Use clear staging, readable action, and motivated camera movement.
- Keep shot transitions coherent and avoid random effects.
- Use period-inspired title cards only when they support the film.
- Keep backgrounds less visually dominant than the characters.
- Ensure the visual mode is consistent from opening to final frame.

## Audio

- Keep dialogue, narration, music, and sound effects on a deliberate timeline.
- Use period-appropriate musical character when requested, but use original or properly licensed music only.
- Use Foley and cartoony impacts sparingly and synchronize them to visible actions.
- Avoid unintelligible dialogue, clipping, abrupt audio cuts, and unintentional silence.
- If voice generation is unavailable, create a clear audio plan and do not fabricate a completed audio asset.

## Technical constraints

- Use the Lemo project contract in `references/PROJECT-CONTRACT.md`.
- Use the existing `render-lemo.yml` workflow as the rendering contract.
- Do not modify or replace `render.yml` or `render-lemo.yml`.
- Do not create a new renderer or switch to Remotion.
- Do not assume local rendering is available.
- Do not install renderer dependencies in the Claude environment.
- Do not run `git clone` to fetch Lemo-Opuscar.
- Do not reproduce Lemo setup/dependency installation steps in the film project.
- Do not investigate renderer internals unless explicitly requested.
- GitHub Actions downloads the library, installs dependencies, and renders the MP4.
- Use only supported project features that can be validated from the available project contract or official documentation. Do not invent undocumented APIs.

## Efficient production defaults

Unless the user specifies otherwise:
- duration: 30–60 seconds;
- aspect ratio: 9:16 for short-form social video;
- resolution: 1080x1920;
- frame rate: 30 fps unless the user explicitly requests another rate;
- scenes: 5–8;
- main characters: no more than 2;
- locations: no more than 3;
- music tracks: 1;
- sound effects: up to 8 distinct cues;
- dialogue: concise, with visual storytelling prioritized.

Keep the scene count, asset count, and code complexity proportional to the requested duration. Prefer reusable character rigs, reusable backgrounds, and shared animation helpers. Do not add costly detail that does not improve the story.

## Quality assurance

Before packaging:
- confirm the chosen mode is stated in `STYLE_SLUG`;
- confirm all required project files exist;
- confirm every asset path resolves with exact filename casing;
- confirm scene durations add up to the intended runtime;
- confirm no scene has unintended gaps or overlaps;
- confirm characters remain visually consistent;
- confirm movement is readable and not excessively jittery;
- confirm audio timing and levels are sensible;
- confirm the build script is executable or invoked with `bash`;
- confirm the project produces exactly one final MP4 in its project root;
- confirm the ZIP contains the project itself, not an extra enclosing folder.

Use `references/QA-CHECKLIST.md` before delivery.

## Delivery

Deliver:
- `lemo-film.zip`;
- a short note naming the selected mode, runtime, aspect ratio, and included audio;
- the exact next steps: upload ZIP to repository root, then run `render-lemo.yml`.

Never claim rendering succeeded until the GitHub Actions run confirms success.
