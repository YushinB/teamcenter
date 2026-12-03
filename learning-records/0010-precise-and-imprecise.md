# Precise vs imprecise: precision is stored on the parent BOM, the rule reads the pin

On 2026-12-02 the user asked to understand precise and imprecise. Lesson 9 teaches that precision is a flag on the parent assembly's BVR (precise = child line stores an Item Revision, imprecise = only the Item), that the rule's Precise entry is what reads the pin, and that each sub-assembly is set separately. New component: `assets/precision.js` sandbox (lock, drift, unlock) plus 5 questions.

**Implications:** Joins the rule-side lessons 6-8 to the stored side. NotebookLM course sources do not cover it (its answer only echoed my own study note, so it is not independent). Menu path, shortcut, sub-assembly, cloning, colors and release-workflow claims are secondary sources only; sandbox simplifies to one flag per Item and "save precise = pin what is shown". Learner has not yet taken the lesson or checked the live instance. Next: confirm the toggle on the instance, then the release workflow.
