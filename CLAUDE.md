# Teamcenter / NX teaching workspace

## Research order (user instruction, 2026-12-02)
When you need facts for a lesson, reference doc, or answer:
1. **Query NotebookLM first** (notebook "Siemens Teamcenter PLM Knowledge Base", id `5f4d9a1b-3a16-4c4f-b2fa-453ed5c6615b`, 23 sources; it is broad/overview material, so detailed rule or config questions often fall through to step 2) (`mcp__notebooklm-mcp__notebook_list`, then `notebook_query` on the relevant notebook; see the `nlm-skill` skill). The user keeps their course material there.
2. **Only if NotebookLM does not have the answer, search the internet** (WebSearch / web-fetch), preferring Siemens primary sources.
3. Say in the lesson which source each claim came from (NotebookLM notebook vs Siemens page vs secondary). Flag anything not confirmed by a Siemens source.

## Workspace conventions
- This is a `/teach` workspace: see `MISSION.md`, `NOTES.md`, `RESOURCES.md`, `learning-records/`, `lessons/`, `reference/`, `assets/`.
- Lessons are in English; reuse components in `assets/` instead of inlining code.
- Never use real exam questions; write original practice questions only.
- Siemens KB pages (`support.sw.siemens.com`) need a login session, so plain fetch fails. Use NotebookLM or a browser.
