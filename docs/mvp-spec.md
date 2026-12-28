# Cloud learning platform — demand validation and first-release specification

> **HISTORICAL — superseded.** This document records an earlier proposal or prototype. It is not a current build plan, pilot scope, or schedule. Use [curriculum-architecture.md](curriculum-architecture.md) as the sole source of truth. Research and design rationale below are retained for reference.

**Date:** December 26, 2026  
**Status:** proposed, not implemented or validated. A companion to the existing curriculum, not a replacement.

## 1. Decision and scope
Conditional GO for a small learning experiment; NO-GO for a full course, cloud sandbox business or certification academy until learning effectiveness and demand are demonstrated.

The problem is the gap between recognizing cloud concepts and independently reasoning about, deploying, and repairing infrastructure. The first audience is developers and computing/IT graduates who can run a local application and use Git and a terminal but have little infrastructure experience. Complete novices may use optional toolchain primers. Do not promise employment or that a simulated exercise counts as industry experience.

Positioning hypothesis: **Understand what happens to your app when it leaves your laptop, then learn to diagnose and operate its infrastructure.** This is a guided, visual, practical learning journey, not a visual architecture editor.

### Existing design decisions to preserve
- [Curriculum map](https://chatgpt.com/library?file_id=libfile_5539e6871bd0819195a651665a757c71&account_id=personal): L01–L85 and optional specializations; existing TinyShop story; guided demonstration first, optional exploration afterward; no mandatory learner grades, quizzes, prediction exercises or progression locks.
- [Production plan](https://chatgpt.com/library?file_id=libfile_632bf2329ab0819181a6ee12cded466f&account_id=personal): implement L02 first, measure local transfer and reuse, then sample L24 (concurrent inventory transactions) before estimating broader production. Certification overlay deferred.
- [L02 implementation brief](https://chatgpt.com/library?file_id=libfile_db478165a5a88191922d74b80dc7e4cc&account_id=personal): authoritative first slice, local ports/listeners, playback and transfer exercise.
- This document adds an external demand-validation plan and specifications for the L01–L03 public on-ramp. It does not authorize widening the first L02 engineering task. Optional independent challenges are research instruments or practice, not mandatory educational gates.

## 2. Evidence and commercial uncertainty
| Evidence | What it supports | What it does NOT prove |
|---|---|---|
| [AWS Cloud Practitioner scope](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) excludes coding, architecture design, implementation and troubleshooting. | Foundational certification does not certify those operational skills. | That Cloud Practitioner is a poor credential or that certification learners will pay us. |
| [AWS SAA guide](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) recommends a year of hands-on design experience. | Architecture practice is important beyond exam preparation. | That our simulations substitute for this experience. |
| [Example junior cloud engineer posting](https://builtin.com/job/cloud-engineer/13619153) lists AWS core services, IaC, Linux, security, Git and automation; [AWS support internship](https://amazon.jobs/en-gb/jobs/10567708/cloud-support-associate-internship-april-2027-start-support-engineering) asks for networking, Linux and scripting. | Practical, transferable skills matter in representative roles. | Job availability, hiring outcomes or demand across the entire US market. |
| [Learner struggling to enter cloud after graduation](https://www.reddit.com/r/AWSCertifications/comments/1rx4vx9/) and [certified worker with limited project time](https://www.reddit.com/r/AWSCertifications/comments/1vgsfbp/) | Some learners need more than certification content; time is a possible constraint. | Prevalence or willingness to pay. |
| [Mixed Skill Builder feedback](https://www.reddit.com/r/AWSCertifications/comments/1ps9gvm/) and [KodeKloud challenge feedback](https://www.reddit.com/r/devops/comments/1vfqoqe/) | Some learners value labs but report friction or still need independent projects. | That those providers are generally ineffective. |
| [SystemBlocks](https://systemblocks.dev/learn/load-balancing), [Growth School Labs](https://labs.growthschool.cc/), [Strigus](https://strigus.io/), [Sr. Architect](https://srarchitect.qzz.io/) | There are already interactive simulation alternatives, including free ones. | That simulation alone is a defensible moat. |
| [Learn to Cloud](https://learntocloud.guide/phase/1/testing-network-connectivity), [Cloud Resume Challenge](https://cloudresumechallenge.dev/docs/), [roadmap.sh projects](https://roadmap.sh/devops/projects) | Good free learning paths, troubleshooting lessons and portfolios exist. | That our guided visual-to-local transfer approach is superior. |
| [Microsoft Learn sandbox FAQ](https://learn.microsoft.com/en-us/training/support/faq?pivots=sandbox) and [Killercoda FAQ](https://killercoda.com/faq/) | No-card, no-cloud-account, no-time-limit foundational learning can reduce friction. | That simulated-only learning is enough for operations. |

**Demand hypothesis:** learners who struggle with abstract infrastructure relationships will start a guided visual lesson, independently transfer the concept to a local task, return for another lesson, and some will pay for a deeper path or assessment. Test each condition separately.

## 3. Discovery before coding beyond L02
Spend 6–10 combined founder hours, then build only the existing L02 prototype while interviews continue.
- Recruit 15 people: five computing grads with little professional infrastructure experience, five application developers/bootcamp graduates, five cloud certification learners. A target audience can overlap; record primary reason and current skill.
- Recruit through existing Code the Dream connections, relevant communities where research requests are permitted, and direct invitations. Ask permission to collect anonymized notes. No unsolicited mass promotion.
- Questions: What was the last cloud task you tried? Show or describe exactly where you got stuck. What resources did you use? How much time or money did you actually spend? Did you independently resolve it? Which job or project are you working toward? Can you show us a recent failure or learning artifact with secrets/personal data removed? 
- Do not lead with our proposed user interface. After interviewing, offer an opt-in prototype slot and observe actual attendance rather than satisfaction alone.
- Capture participant code, audience, prior skills, recent task, observed difficulty, current alternative, actual spending/time, repeated problem, prototype booking and consent. Separate actual past behavior from stated intentions.
- Proposed decision: if fewer than 6 of 15 can describe a recent concrete conceptual or troubleshooting difficulty aligned to our slice, re-examine target or pain point before expanding. This is a founder decision rule, not a population estimate.
- Compare the same topic with a free alternative: SystemBlocks visualization, a relevant Learn to Cloud reading, and one real local exercise. Do not misrepresent features; use an original lesson.

## 4. Product contract (first three lessons)
Learner arrives at a ready-made, readable infrastructure scene. A short objective and one motivating question. Show normal behavior first, stop at meaningful steps, then contrasting fault. Explanation is next to the affected component or in a synchronized panel; state labels work without animation. Pause/continue, next step, replay/reset, optional Explore, separate Apply task, then next lesson. No account, cloud subscription, payment card or required quizzes. A local practical exercise needs the documented local runtime; the visual lessons do not.

Shared story: TinyShop, a small online business with an app currently running on a developer's computer. Original block styling and prose; do not duplicate a competitor's site design.

### L01 — What actually answers the browser?
**Prerequisite:** can run supplied local app; optional computer/terminal primer. 
**Objective:** differentiate host, client/browser, server/app process and HTTP response. Understand a computer may be on while a process is stopped.
**Starting scene:** one host, browser/client, one running app listening on loopback port 3000. Label logical request flow, not physical network topology. Client and process on the same host.
| Beat | Change / observation | Teaching point |
|---|---|---|
| Orient | Host and process shown separately, app running | The host runs the app; it is not itself the application. |
| Request | Browser targets the supplied local endpoint | A client initiates a request. |
| Handle/return | App handles request and returns illustrative HTTP 200 | HTTP response requires an answering listener. |
| Stop app | Host stays running, app stops, listener absent | Computer being on is insufficient. |
| Retry | No application response; connection fails | Connection failure is not an HTTP error response. |
| Contrast | Restart app; request succeeds | Recovery must be verified. |
Optional Explore: stop/start app; request. Apply: run starter locally, curl endpoint, stop process, retry and restart. Record actual output (platform-specific wording allowed). Optional transfer: explain why a running computer does not guarantee the app is reachable. 
**Done:** accurate normal/failure contrast; no fabricated HTTP response; verified local experience; keyboard/reduced-motion/mobile layout.

### L02 — How does the request find the right application?
Implement this FIRST using the existing build brief. Keep its scope strictly ports/listeners; a full TCP handshake, DNS, TLS, remote routing and firewalls are deferred.
**Prerequisite:** L01 concept, available as a brief inline orientation even if L01 is not built yet.
**Objective:** explain destination address and destination port as separate selections; host and app availability are different. For this controlled loopback example assume TCP and one listener per address/port.
**Starting scene:** localhost client, App A running on 3000, App B running on 4000, host running.  
| Demonstration | Starting variation | Expected result |
|---|---|---|
| Normal | destination 3000 | App A handles HTTP and returns its own response. |
| Port mismatch | destination 3001; apps unchanged | Host running but no listener: connection fails; no app gets HTTP. |
| Stopped app | App A stopped; destination 3000 | No listener; connection fails; App B unaffected. |
| Optional alternate | destination 4000 | App B handles request and returns different response. |
Explain each beat, not just animation. When stopped, remove or mark listener absent; empty/missing port is not an endpoint. Ensure localhost is not described as an address on another host.
Optional Explore: choose destination port, start/stop App A, send request. Changes use same rules as guided scenes. Reset restores baseline.
Apply: two small Node HTTP processes, different response bodies, configurable port, default loopback. Demonstrate `curl http://127.0.0.1:3000/`, a matching 4000 request, and an unmatched 3001 request if port available. Document listing listening sockets using platform-appropriate tools (Linux `ss -lnt`; macOS `lsof` equivalent; Windows/WSL explanation); avoid exposing hosts to the public internet. Stop and restart both cleanly. Include unfamiliar port variation with no pre-labelled fix. 
**Done:** all cases and playback invariants pass; accurate listener model; actual starter runs and stops in a clean session; public lesson can be used without local installer.

### L03 — Can someone visit when my laptop is off?
**Prerequisite:** L01–02. 
**Objective:** explain why hosted compute exists, separate application uptime from developer's machine uptime, understand introductory infrastructure responsibility.
**Starting scenes:** A: developer-laptop host only. B: separate illustrative rented host running a deployed app. Browser client represents a different customer in B. For A keep the demonstration local or explicitly assume a separately configured remote access path; do not imply all home apps are publicly reachable.
| Beat | Observation | Teaching point |
|---|---|---|
| Local development | Developer accesses local TinyShop | Local delivery is useful for development. |
| Laptop switched off | App stops, local endpoint no longer usable | Availability depends on its actual running host. |
| Deploy copy | Separate host has its own running process, endpoint and configuration | Hosting means running somewhere else; just renting a VM does not deploy code. |
| Developer laptop off | Rented host remains running and reachable in the simplified model | Independence of runtime; requires deployment and working network access. |
| Rented host/process failure | Request fails | Cloud does not automatically mean high availability. |
| Compare managed service | Show responsibility table for hardware, OS, runtime/app and data | Different service models shift responsibilities; customer remains responsible for appropriate access/data/config. |
Optional Explore: toggle developer laptop, rented host and app process; compare outcomes. Clearly state routing, public access and DNS are assumed in the hosted scenario, not actually created. Do not model VM vs managed-service details as identical across vendors.
Apply/design: place app process on a supplied second local runtime/container if already available, or use a labelled architecture exercise; describe which host needs to keep running. A separate optional later deploy uses the validated starter AWS environment; no real cloud account is part of L03. Record a short responsibility/availability explanation. 
**Done:** distinguish rented host vs deployed app vs managed service; host failure cannot produce successful response; no promise of zero costs or automatic fault tolerance.

### Optional independent mini-challenge (after on-ramp)
Fictional customer reports TinyShop inaccessible. Scenario variants: new unused destination port OR stopped targeted app, running host and unaffected second app. Change values/IDs to prevent memorization, not conceptual difficulty. Learner inspects address, listener and process status, proposes a fix, applies it and sends test request. Do not show the fault label or correct repair before attempt; optional hints layered from observation to worked example available. Verify normal and unaffected-app paths. Ask for a one-sentence explanation; human rubric in formative study, not automatic natural-language judgment. Allow repeat/reset and reveal full solution afterward. No grade required to navigate.

## 5. Shared visual framework: bounded engineering specification
Build only the subset needed by L02; L01 and L03 reuse demonstrated pieces later. React + TypeScript + Vite if new repo; otherwise existing conventions. HTML/CSS blocks with SVG connections and a semantic linear trace. Use original visuals, responsive authored layouts, no dependency on a drag-and-drop editor. 
```text
Lesson definition -> guided sequence or domain action -> reducer/model
                                                        |
                                                 immutable snapshot
                                              /       |         \
                                         renderer   trace     checks
```
Proposed contracts (illustrative types, not committed implementation):
```ts
type Node = { id: string; kind: 'host' | 'client' | 'process'; label: string; parentId?: string }
type ProcessState = { hostId: string; appId: string; running: boolean; address: string; port: number }
type SceneState = { hosts: Record<string, {running: boolean}>; processes: ProcessState[]; destination: {hostId: string; address: string; port: number}; outcome: 'idle' | 'response' | 'connection-failed' }
type Beat = { id: string; caption: string; focusIds: string[]; /* explicit snapshot or domain event */ }
type Action = {type:'set-port'; port:number} | {type:'set-process'; appId:string; running:boolean} | {type:'send-request'} | {type:'reset'}
```
Model contract: the endpoint (host/address/port in the simplified TCP setup) has a live matching listener only if host and process are running and the modeled address matches. A response is only generated after delivery. One listener per modeled endpoint; invalid duplicate listener rejected rather than silently choosing. Stopped host prevents all hosted process delivery in L03. The model does not emulate physical packets, TCP retransmission, timing, OS networking, DNS, routing, filtering, TLS, provider APIs or actual billing. Mark model outcome separate from any synthetic output. Local practical observations are real and separate.
State transitions must be pure/deterministic; animation reads state and never determines outcome. Snapshot per scenario, ordered trace and beat cursor. Replay/reset/scenario switch cancel previous pending playback, restore correct snapshot and clear histories that belong to older attempt. Pause, step exactly one beat, continue. Optional variations invoke model rules, not UI-specific duplicate logic.
Use authored sequences for normal demonstrations (no need to simulate every detail) but validate them against the same causal rules. Allow distinct domain models and timelines later; do not design universal graph engine or provider abstract model prematurely.

Potential files: 
- `lessons/l02/definition.ts` (scenes, captions, beats, variations)
- `models/listeners.ts` (state, delivery rules)
- `runtime/playback.ts` (cursor and cancellable timing)
- `components/Scene.tsx`, `Block.tsx`, `Trace.tsx`, `PlaybackControls.tsx`
- `starter/` (real local apps and instructions)
- `tests/` (model, playback, UI/keyboard, local smoke tests)
Do not implement all future features by designing types for them now.

### Acceptance tests
- Normal A, alternate B, unmatched port, stopped A, stopped host (L03 only); no HTTP result on failed delivery. A stop does not affect B.
- Exact deterministic replay; scenario switch/reset during autoplay; no pending timers after unmount; isolated instances; invalid port/listener configurations handled visibly.
- Each guided example understandable without any required manipulation; no navigation locks.
- Keyboard accessible buttons/focus, screen-reader labelled state/trace, reduced-motion equivalent, touch, narrow/mobile layout without clipping; do not rely only on red/green.
- Starter actual successful request + failed connection + restored response; setup and explicit cleanup run from clean session. No cloud resource provisioning, no external traffic, no secret collection.
- Inspect failure semantics against actual local behavior without claiming every real connection error implies one cause.
- Record authored hours separately for shared renderer, playback, model, technical review, exercise, testing and revision. Verify locally and report only tests actually performed.

## 6. Evidence and validation
Use the existing production plan's L02 five-person formative pilot without changing its criteria: at least 4/5 learners independently diagnose, repair and explain each unseen mismatch, stopped app and local transfer task; no unresolved critical accuracy/accessibility defects. Allow at most two revisions with fresh five-person cohorts. This gate controls product expansion, not learners.
Then sample L24 (transaction/timeline explanation) as specified in production plan to establish reusable architecture without forcing all lessons into a connected graph. Design L01 and L03 now; schedule their implementation after L02 gate, reuse experiment as agreed in production plan.

### Larger pilot once the on-ramp is ready
- Recruit approximately 30 comparable learners; record baseline and consent. Random assignment if feasible to the same objective using our lesson vs a free conventional explanation of comparable scope/time. Avoid selecting weak competitors intentionally.
- Pre-test and post-test with equivalent different variants; unseen local task; delayed follow-up 7 days later. Track assisted vs independent attempts, completion time and errors. Make learn-mode guidance available; measure separate optional assessment unaided.
- Report raw counts, distributions, missing data, group sizes and baseline differences. Small pilots cannot establish broad causal superiority; use results directionally.
- Commercial validation separate: public free three-lesson on-ramp and optional waitlist for deeper path; ask whether they want the next chapter and track actual returning visitors who opt in. No fabricated testimonials or job guarantees; no mandatory account for lessons.
- Provisional targets (founder choices): 50 qualified starters; >= 30 finish 2 lessons; >= 20 attempt optional transfer; >= 12 return within 7 days; >=5 paid purchases of a clearly described, deliverable paid course or workshop once available. Use explicit denominator, test duration and opt-in analytics; distinguish voluntary return, purchased and refunded. Do not charge for unavailable work without clear delivery/refund terms and genuine agreement. Pricing experiment: $39–79 one-time path or $12–19/mo if ongoing value is available, not a validated price.
- If conceptual transfer poor, revise explanations; if learning good but no repeat use, interview for relevance/format; if return strong but no payments, test different audience/offer. If repeated pilots fail or buyers only want free tools, pause rather than build more lessons.
- Employer/educator review: five practitioners or instructors evaluate real artifacts and explanations using rubric for correctness, independence, documentation and security. Ask what role they map to, what missing, and whether they'd use these lessons. Simulations cannot certify production experience.

## 7. Delivery order and cost
1. Interview and recruit while implementing already-scoped L02 guided demo + local exercise.
2. Run L02 formative pilot; revise within existing protocol.
3. Sample L24 representation/reuse; measure authoring and technical review effort. Keep domain-specific models.
4. Build L01 and L03 and optional incident task if evidence supports continuing. Launch small public on-ramp, static hosting, local progress, no backend at first; analytics consent as required.
5. Run transfer, return and payment experiments; only then estimate broader path using actual observed hours. Later real AWS starter must be validated for safe identity, bounded charges, teardown and no residual resources, as in production plan.

Initial planning allowance: 6–10 founder hours for discovery and recruitment, 25–45 for L02 prototype, exercise and technical review, 6–12 for first formative pilot/synthesis, 10–20 for L24 experiment, 20–40 for L01/L03/challenge and public integration; add 25% contingency (roughly 84–159 total combined hours across those workstreams; pilot revisions or setup difficulties may increase it). These are estimates, not measured or a fixed deadline; replace with actual effort. Split technical model and tests vs learner experience/authoring, review each other's work, preserve small session boundaries for two part-time founders.
Cash assumption: $0 using existing tools and local development, optional domain $12–25/year plus $0–20/month static hosting and $0–150 pilot incentives; no real cloud labs, AI inference or payment systems initially. Estimates exclude time and later hosting/lab consumption.
Do not implement authentication, full certification prep, all-provider labs, paid sandbox hosting, general architecture editor, complex status dashboard, AI mentor or 85 lessons during this phase.

## 8. What would count as a defensible product?
A growing library of technically correct, coherent, tested explanations plus real transfer tasks and objective verification; evidence of learning retention and usefulness; instructor/learner workflow; consistent design and earned trust. Not the number of animated blocks. The educational benefit is plausible and supported by signals; competitive advantage and sustainable business demand remain unproven.
