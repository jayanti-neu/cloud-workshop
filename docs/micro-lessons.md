# Micro-lesson product direction

> **HISTORICAL — superseded.** This document records an earlier proposal or prototype. It is not a current build plan, pilot scope, or schedule. Use [curriculum-architecture.md](curriculum-architecture.md) as the sole source of truth. Research and design rationale below are retained for reference.


This implements the founder's December 2026 feedback: one concept per page, fewer visual elements, a gradual progression, and learning that works in short interruptions. This chapter supersedes the previous large, multi-scenario L02 page as the initial learning experience; the original remains on main until review.

## Learning contract
- Introduce a concept using one brief explanation and a focused visual.
- Reuse a familiar setting (TinyShop) and visually enlarge the system only when the next concept requires it.
- At most one optional guided action, no compulsory prediction, experimentation or quiz.
- Continue and Previous are predictable. Contents allows jumping. Completion is recorded only by continuing or finishing; jumping does not mark intervening pages as complete.
- Resume locally. No login or cloud account required.
- Real lab tasks belong in a separate practice area, not the foundational page.
- Simulations teach mental models; they are not evidence of real infrastructure operation or employability.

## Pilot
The first ten micro-lessons cover host, running process, stopped process, multiple apps, requests, IP addresses, ports, wrong-port failures, a remote host, and cloud resources. Approximate time per concept: 1–3 minutes, not measured yet.

Founder review: on phone and desktop, note where content is unclear or crowded, which terms are unfamiliar, whether the diagram adds meaning, and whether the next lesson feels natural. Review technical statements independently. Then invite 5–10 learners to try the chapter. Collect comprehension via an optional discussion or a separate real lab, not forced quizzes. Measure whether they return to a lesson after an interruption; ask about the pace, clarity, and perceived usefulness. Only then expand the roadmap, including longer job-oriented practice and portfolio evidence.

## Deployment
Deploy the reviewed production branch with Cloudflare Pages Free static hosting. Keep development on branches, source private and previews separate from promotion. A Free account is sufficient for this architecture within its limits. Never enable paid compute, real cloud sandboxes, external tracking, or subscriptions without a deliberate decision.
