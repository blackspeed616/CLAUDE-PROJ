# Production QA checklist

## Story
- Does the film answer the user's actual topic?
- Is the central premise understandable without prior context?
- Are factual claims accurate and appropriately qualified?
- Does each scene change the situation or reveal character?

## Visuals
- Can the leads be distinguished in silhouette?
- Are outline weight, palette, shadows and face design consistent?
- Are important actions readable on a phone?
- Are reaction shots and pauses given enough time?
- Are subtitles clear and outside the face/action safe area?

## Audio
- Is the selected language consistent across dialogue and subtitles?
- Are voice profiles stable across lines?
- Is dialogue intelligible over BGM?
- Are SFX synchronized to visible events?
- Are music tails intentionally handled at hard cuts and silence beats?

## Technical
- Are all required project files at archive root?
- Is `STYLE_SLUG` exactly `scifi-toon`?
- Does `build.sh` use `$LIB`?
- Are all assets local or fetched by explicit build steps?
- Does the build leave exactly one root-level MP4?
- Have syntax and path checks been performed?
- Has the actual GitHub Actions run been tested? If not, say so clearly.
