---
feature: projects-hierarchy
status: active
lane: L1+
tdd: off
branch: feat/projects-hierarchy
---
# Projects: three levels of emphasis

## Specs
- S1 "poner de proyecto destacado el de doctool, snapload moverlo a segundo plano y tambien darle foco por una parte a naux y al rag" - accept: doctool is the large card, Naux and the RAG share the second row, SnapLoad and Portafolio are compact - check: `lab/publicar-portafolio/check-hierarchy.mjs`

## Constraints
The RAG repo is private and the app is local: no demo or source link, and the card says so. Another session owns `feat/landings-carousel`; keep the edit to `ProjectsSection.tsx` mergeable with it.

## Tasks
- [x] T1 Captures: RAG with fictional documents, smaller Naux image - by: main
- [x] T2 `tier` in the data and three card sizes - by: main (one file, needs visual judgement)
- [ ] T3 Verify and publish - by: main; push and merge need owner approval

## Verification evidence
2026-12-27: tsc and eslint clean; Cloudflare build passes; `check-hierarchy.mjs` passes at 320, 390, 768, 1024, 1440 and 1920 px and fails 6 times on the live site (old order). Reviewed at 1440 and 390 px. The RAG capture replays recorded answers from the project's own evaluation over its fictional documents.

## Next step
Owner approves push and merge.
