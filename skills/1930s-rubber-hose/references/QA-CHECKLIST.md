# QA Checklist

## Creative
- [ ] Mode selected and consistent throughout.
- [ ] Character designs are original and distinguishable.
- [ ] Silhouettes and facial expressions are readable.
- [ ] Rubber-hose limbs remain flexible and coherent.
- [ ] Squash-and-stretch preserves volume and identity.
- [ ] Action timing includes anticipation and follow-through.
- [ ] Backgrounds support rather than compete with the action.
- [ ] No unrequested mixing of visual modes.

## Technical
- [ ] `TREATMENT.md` exists.
- [ ] `STYLE_SLUG` exists and contains one valid mode slug.
- [ ] `build.sh` exists and runs with Bash.
- [ ] `index.html` exists.
- [ ] Every referenced asset exists.
- [ ] No absolute machine-specific paths.
- [ ] Runtime and scene timing are internally consistent.
- [ ] Audio files and cue references resolve.
- [ ] Exactly one final MP4 is produced in the project root.
- [ ] ZIP has project files at its root, without an enclosing folder.
- [ ] Style slug compatibility with the current GitHub Actions workflow has been verified.

## Delivery
- [ ] ZIP is named `lemo-film.zip`.
- [ ] User is told to upload it to the repository root.
- [ ] User is told to run the existing `render-lemo.yml`.
- [ ] Rendering is not described as successful until Actions confirms it.
