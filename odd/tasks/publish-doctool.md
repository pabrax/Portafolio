---
feature: publish-doctool
status: active
lane: L1+
tdd: off
branch: feat/publish-doctool
---
# Show doctool in the portfolio

## Specs
- S1 "dentro del portafolio vamos a reemplazar dotfiles por doctool" - accept: the Projects section shows doctool with capture, demo link and code link, and no Dotfiles card - check: browser assertions on the built site
- S2 "me documentes en una carpeta lab que fue lo que hiciste y como lo hiciste" - accept: a guide in `workspace/lab/publicar-portafolio/`

## Scope
In: `app/data/projects.ts`, `public/preview/`, lab guide and capture script. Out: doctool source (UI change in progress elsewhere), other portfolio sections.

## Constraints
No push or merge without approval. Captures use generated sample files only.
The public demo has one library shared by every visitor and no login: the owner decides about it before this branch is published.

## Tasks
- [x] T1 Capture doctool with sample data - by: main - accept: 16:9 image, no real documents, reproducible by script
- [x] T2 Replace the Dotfiles entry with doctool - by: main (one data entry) - accept: S1; lint and both builds pass
- [x] T3 Lab guide - by: main - accept: S2
- [ ] T4 Publish (push, PR, merge) - by: owner approval - accept: live site shows doctool

## Verification evidence
2026-12-27: lint clean; normal and `WORKERS_CI=1` builds pass; `check-project.mjs` 25/25 on the static build (320, 390, 768, 1440 px) and 10 failures on the live site, which still shows Dotfiles. Capture reviewed at 1440 and 390 px. No Python tests exist in this repo.

## Next step
Owner decides about the shared library of the public demo, then approves T4.
