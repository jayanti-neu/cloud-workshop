# Cloud Workshop — current curriculum and delivery plan

**Status: AUTHORITATIVE.** This is the only current plan for curriculum scope, sequence, implementation and validation. The original 85-lesson map, L02/L24 production proposals, roadmap, MVP spec, prior micro-lesson direction and [architecture v1](history/curriculum-architecture-v1.md) are historical reference/backlog, not parallel schedules. The application is an implementation of this plan, not another source of curriculum decisions. If code differs, correct it or update this plan explicitly in the same PR.

## Current decision and release boundary

**Only build and validate the first narrative chapter.** We are not implementing the rest of the core course or any specialization yet. No real cloud accounts, paid labs, course authoring platform, authentication, or provider certification tracks are in this release. The initial L02 prototype and ten-page micro-lesson redesign remain available through Git history. The current chapter is a corrected candidate, not validated learning or market demand.

The learner follows TinyShop from running on their laptop through local messages, addresses, loopback, ports, connections, listening processes and controlled local network reachability. They encounter the outside-network problem, then see a short conceptual hosting/deployment bridge. Rental is not deployment. The bridge does not teach real cloud provisioning or claim public reachability. Finish with optional real loopback-only practice. The entire chapter is one small story; each page introduces one necessary mental model, not a list of definitions.

### Pilot chapter: exact authored order

| ID | Learner's next question | Concept / visible behavior |
|---|---|---|
| host | Where does my shop run? | TinyShop on laptop; host = computer running the application. |
| process | Why doesn't having the files mean the app works? | Start app; running program = process. |
| stopped | What if the app stops? | Host stays on; running process stops. |
| multiple | Can the host run another app? | Two separate running apps share one host. |
| request | How does my browser ask for a page? | Browser and app on same host; HTTP = web request/response rules, successful response. |
| ip | How does a network message find its destination? | Example IP addresses identify network destinations, not app names. |
| localhost | Why does this address refer to my own device? | Loopback address = special IP destination that returns traffic to the sending device; localhost normally resolves to a loopback address (127.0.0.1 in our IPv4 example); visualize internal return before selecting an app. |
| port | How do two apps share one address? | Address plus port number identifies intended endpoint; configure 3000 and 4000. |
| tcp | What happens before the web request? | In this example HTTP uses TCP; connection first, then ordered delivery; no HTTP response yet. |
| listener | How does the operating system find an accepting application? | Running process can ask OS to wait for connections at an address and TCP port; definition of listener. |
| wrong-port | What if I mistype 3000 as 3001? | No matching listener in our controlled example, TCP connection fails before an HTTP response. |
| phone-localhost | Why doesn't sending localhost to my phone work? | Phone refers to itself, not laptop; no listener on phone. |
| lan | What address should I use on the same Wi-Fi? | Example private/local LAN address of laptop; shared network alone isn't enough. |
| binding | Why can't the phone reach a loopback-only app? | Choice of listening address; diagram-only change to intended LAN address, only reachable if network/rules permit. |
| firewall | What if the app is ready but traffic is blocked? | Firewall permits/denies intended traffic separately from binding. Only simulated traffic; no real firewall changes. |
| outside | Why can't a friend elsewhere use my private address? | Private LAN address normally not publicly routable; reachability requires an intentionally configured path. Security/reliability concerns, not home router forwarding instructions. |
| remote | Does renting another computer install my app? | New host is empty; app remains on laptop until deployment. |
| deployment | How do we get our app running on that host? | Guided beats: deliver code/artifact, prepare runtime/dependencies/config, start process, verify inside host. No assumed public ingress. |
| cloud | What has changed now that the app is remote? | Laptop can turn off; app continues running on the remote host. Public traffic still needs an intended secured path. Provider details and costs follow only after pilot. |

One or a few guided visual beats per lesson when meaningful (deployment requires multiple). Each initial view explains context, each beat shows and describes a change, and one short bridge motivates the next lesson. No forced interaction or quiz. The visual refinement pilot uses small device illustrations separate from lightweight logical diagrams for host/process and loopback. The previously built local-network and deployment scenes and other schematics remain provisional; review these proof-of-direction pages before redrawing every scene. Device art is illustrative, and the logic is explicitly modeled rather than inferred from the artwork. Network comparisons change only modeled source/address and show the actual modeled outcome. Reversible actions use start/stop controls; repeated requests replay without an artificial reset, and multi-step deployment has an optional restart. These refinements do not expand the lesson order or validation boundary. The locally downloadable Node lab uses IPv4 loopback only, two apps with different ports, curl, wrong-port and stopped-process examples. It does NOT teach opening Wi-Fi or Internet access. LAN, firewall, and deployment scenes are illustrative.

### Validation gate (not yet passed)

- [ ] Founder walkthrough on phone and desktop; independent technical review of statements, terminology, diagrams and safety.
- [ ] Observe at least five target learners (aim for 5–10): beginners with runnable app or supplied starter, differing availability/time constraints. Obtain consent for observations; take anonymized notes, no tracking SDK.
- [ ] Ask learners to explain in their own words why localhost fails on another device, distinguish wrong port vs stopped process, and why renting a host alone doesn't deploy code. Use short unfamiliar scenarios, not compulsory product quizzes.
- [ ] At least four of the first five learners should explain all three distinctions without prompting after viewing; observe whether they can resume after interruption. Offer the local lab or supplied evidence walkthrough; record actual independent task attempts and errors separately. Treat thresholds as provisional founder decision rules, not statistical proof.
- [ ] Record time, confusion, accessibility, skipped concepts, desire to continue and comparable free alternatives. Fix incorrect mental models before expanding; evaluate return behavior and genuine willingness to pay independently.

No second chapter, new specialty authoring, L24 framework experiment, paid infrastructure or certification work until we consciously review findings and decide what to build next. Failed pilot means repair/retest, not widen the scope. Keep old research as evidence, not instructions.

## Longer-term core competency map (provisional, frozen beyond pilot)

Target: common junior cloud engineering/support tasks, not guaranteed employment. Explain, interpret, configure, verify, diagnose, document. Browser lessons alone do not demonstrate job readiness; real tasks and observed outcomes are important. Use one reference provider for actual labs (AWS tentatively) rather than three parallel implementations. Keep concepts vendor-neutral. Budget, identity hygiene, restrictive access, verifiable cleanup and cost awareness are recurring concerns. Teach provider specifics only when lab is authorized. Do not install paid resources or ask learners to expose home services in the current pilot.

The following is a bounded topic backlog to prevent omissions, not a lesson-by-lesson plan or delivery commitment:

| Stage | One primary outcome | Boundary and depth | Practical evidence (future) |
|---|---|---|---|
| 00 Tool basics | Run a provided app and use terminal/Git. | Optional primer; basic files, commands, config, error messages. | Run/stop app; record commands. |
| 01 Local app | Explain and diagnose the local request path. | Host, process, loopback, IP, ports, HTTP/TCP/listener. | Local HTTP lab. |
| 02 Local reachability | Trace why another device can or cannot reach app. | LAN address, binding, firewall, private vs public, default gateway concept. No subnet math, IPv6 depth, tunnels, complex NAT or router changes here. | Controlled simulation and optional later isolated local task. |
| 03 Cloud foundations | Explain why rent a host and responsibility/cost boundaries. | Regions/AZs, compute types, account MFA/limited identity, budget and teardown before lab. | Compare choices, cost/cleanup checklist. |
| 04 First deployment + scripting | Deploy/verify one controlled service and automate repeatable checks. | Linux processes/services, remote admin, config, DNS/HTTPS, logs. Introduce Bash first (variables, quoting, conditions, loops, exit codes; service/health-check script), then Python (HTTP/JSON, errors, simple automation and safe retry). Integrate progressively, not a separate full programming course. | Deploy safely; Bash check of running service; Python health-check/report consuming JSON; verify failures and cleanup. |
| 05 Network and early IaC | Recreate a small isolated network and app host from versioned configuration. | Two short subchapters: network CIDR/subnet planning, routes and ingress/egress; then **hands-on IaC** immediately (read/modify a small template, plan/apply/verify/destroy, inspect state and avoid secrets). Intro VPC and limited rules. Do not repeatedly manually build later resources. NAT/endpoint choice revisited when supplier egress is needed, not a prerequisite to first deployment. | Plan small non-overlapping subnets; provision one bounded stack from IaC or local substitute; inspect changes, verify and destroy. |
| 06 Access and data protection | Limit access to intended humans/workloads. | IAM roles and temporary credentials, policies/trust, secrets, encryption; isolate and diagnose denied access. No advanced federation/hybrid governance required initially. | Scope permissions; automate access verification using earlier scripting. |
| 07 Durable data | Preserve orders and photos safely. | Storage lifecycle and block/file/object; managed relational DB, basic transactions, scoped access, backups/restore. Split storage and database labs; no advanced migration/analytic pipeline. | Create scoped storage, connect database, verify restore; repeat with IaC and scripts. |
| 08 Operate and diagnose | Find and repair one fault from evidence. | Logs, metrics, traces, alerts; process/network/identity/data diagnosis; incident note and cleanup. Recovery objectives/redundancy elaborated next. | Script log/health checks and verify repair; runbook. |
| 09 Scale and recover | Maintain service under demand/failure. | Health, load balancing, scaling, state, cache/CDN, backup vs replica, AZ failures, RTO/RPO. Break into capacity, recovery and cost subchapters. | Load/failure exercise with observed results, IaC and automation. |
| 10 Background work and execution choices | Process one task independently of web request. | Queue/worker, retries/idempotency, one basic container/function example. No streaming platform, orchestration deep dive or reporting pipeline in this stage. | Duplicate-safe job, health and logs; script failure check. |
| 11 Delivery and capstone | Deliver, roll back and hand off an integrated workload. | Build/test/artifact, CI/CD, deployment identity, environments, IaC modules/state/drift (extend stage 05, not first exposure), releases, cost/security review. Fresh requirements brief and incident task. | Reproducible repo, tests, pipeline, least privilege, verified restore/rollback, cost/teardown, diagram/runbook and incident report. |

Scripting and IaC recur in later labs; they are working skills, not glossary entries. Detailed subtopic placement after stage 02 is provisional; each future chapter receives its own narrow competency and prerequisite check only after validation. Don't assume the first 19 pages constitute a completed cloud course.

## Specializations: frozen

Previous branch skeletons are preserved in [architecture v1](history/curriculum-architecture-v1.md). No additional specialty curriculum or implementation before the pilot gate. When authoring resumes, use the same guided scenario approach and record each concept's introduction, core task/practice, deeper branch prerequisite and exit task. Core must support common junior operations without specialist courses; a specialization extends depth (e.g., advanced IPv6, VLSM, hybrid routing, Kubernetes scheduling, security forensics), not repairs missing required knowledge.

## Deliver and verify

Keep changes in a review PR; CI must pass, including actual starter test, curriculum order, browser navigation/progress, deployment steps, and mobile overflow. Maintain the owner-only preview for founder review; connecting Cloudflare Pages is pending account authorization and is separate from learner validation. Stay on free static hosting, no paid services. Update this document and implementation together; retain historical docs with a prominent superseded banner. Next action after this correction: technical review and first learner sessions, not another curriculum expansion.
