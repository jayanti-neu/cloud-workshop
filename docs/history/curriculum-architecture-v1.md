**HISTORICAL — superseded by the [current curriculum plan](../curriculum-architecture.md).** Retained for reference only; no current implementation commitments.
# Curriculum architecture — proposed core spine and specialization boundaries

Status: draft for founder review. This refines the original 85-lesson map and the micro-lesson experiment. It does not authorize building every lesson, paid cloud resources, or replacing the existing working prototype. The original map is preserved as a topic backlog; its lesson IDs are useful sources, not mandatory screen IDs.

## Product outcome

The main path prepares learners to perform common junior cloud-engineering and cloud-support tasks with guidance initially and increasing independence: deploy and update a small workload, control access, trace requests, diagnose incidents from evidence, restore a service or its data, automate repeatable changes, understand costs, and hand a system over safely. No guarantee of employment or certification. An advanced architecture or specialist role needs additional depth and experience.

Concepts are vendor-neutral first. Use one concrete reference provider for real cloud labs (AWS first, subject to review), with comparable Azure and GCP service mappings where useful. Do not require learners to provision three cloud environments. Use no-account browser demonstrations and local labs first; real cloud exercises need explicit prerequisites, cost limits, teardown steps, and current provider-specific instructions. Never treat a browser illustration as a real cloud environment.

## Teaching contract

TinyShop grows from a single local process into a small operated system in response to real requirements, failures, constraints, and customer needs. Every stage answers "what changes now, how does it work, who can access it, what fails, how do we verify it, and why would we choose the next approach?" Not all of these questions are on the same screen.

A stage is a chapter, not one page. Split it into small connected views, each introducing one new idea, showing what happens in the visual, explaining why, and naturally connecting to the next question. A meaningful journey is not a collection of definitions. Keep the visual scene stable when possible. Provide optional depth links without interrupting the main narrative. Short written guidance and a single relevant visual or guided sequence; actions are not prerequisites for understanding. No mandatory quiz, grade, or progression lock.

For practical job readiness, however, the learner must actually perform and troubleshoot real tasks; completing the explanatory screens alone is not sufficient. Provide separate guided labs, worked solutions and optional independent variants. Capture evidence through a repository, a diagram, a runbook, an incident note and observed verification rather than treating quiz completion as competence.

## Main learning path

| Stage | TinyShop situation | Required core knowledge and working competence | Practical outcome / evidence | Existing backlog crosswalk |
|---|---|---|---|---|
| 00 · Toolchain on-ramp | We need to start the supplied app and inspect it. | Optional terminal/Git setup, filesystem and configuration basics, command exit status, reading errors, editing a config and safe credential handling. Provide Windows/WSL/macOS/Linux paths. No coding course prerequisite beyond following the supplied example. | Clone or download, run, inspect, stop and restart a supplied local app; record version and command. | Entry assumptions, L01; new beginner primer |
| 01 · Inside one computer | The app works on my laptop. What actually responds? | Host vs process vs client; memory, disk and OS at the level needed to operate; localhost/loopback vs network address; listening address, protocol, port, HTTP request/response, connection failure vs HTTP error. Identify process and listener, inspect logs and environment settings. | Run the two local servers, trace a successful request, repair wrong port and stopped process. | L01–02, L09, L21 |
| 02 · From my computer to another | The developer wants to preview the shop on a second device. | Interface/address, IPv4 and IPv6 in context; LAN, Wi-Fi/switch/router, DHCP and DNS basics; private/public addresses, subnet/CIDR, default gateway and routing, NAT/CGNAT, local binding vs firewall, network boundaries, URL/hostname vs network reachability. A localhost URL points to the requesting device. A shared Wi-Fi connection does not guarantee reachability. Compare outbound connections, explicit exposure and tunnels conceptually. Explain HTTP/TLS/authentication risks before public exposure; no home-router reconfiguration in the core lab. | Trace network paths; diagnose supplied local binding, wrong address, blocked connection and DNS scenarios. Controlled same-LAN lab optional, with non-sensitive dummy app and restricted exposure; safer isolated simulated alternative always available. | L02, L10, L12–15, L25; expanded local pre-cloud chapter |
| 03 · Why the cloud, and where | A real customer wants the shop reachable when my laptop is off. | Remote hosting alternatives, cloud on-demand resources and shared responsibility; regions/AZs/edge and failure domains; service models VM vs managed app vs function; accounts, MFA, limited identity, budgets/tags/resource lifecycle and verified teardown before provisioning. Budget alerts are not hard spending caps. | Compare local, rented VM and managed hosting under simple requirements; assign responsibilities and choose region/size, make a cost-and-cleanup checklist. | L03–07, L06, L78 |
| 04 · First controlled deployment | Run TinyShop independently of my laptop. | VM image/CPU/RAM/disk, Linux filesystem/permissions/processes/package/runtime, restricted remote administration, environment config, service manager, logs, app binding vs network rule, DNS/hostname/TLS and certificates. Understand basic container image/runtime and compare managed alternatives; don't open unrestricted admin access. | Provision a bounded lab (local VM/container substitute available), deploy and run app as a service, inspect logs, recover from stop/reboot, verify intended access and clean up. | L07–11, L68 |
| 05 · Network boundaries and identity | The service is reachable; not every component or person should be. | VPC/subnet CIDR planning, route associations/internet gateway, public/private placement and addresses, ingress/egress security rules, stateful/stateless filters, NAT vs endpoints, DNS and path inspection. IAM principal/action/resource, least privilege, roles/temporary credentials, basic federation, explicit deny, secrets, encryption and key responsibilities. Authentication vs authorization. | Build or inspect a small restricted network and role; prove intended access, diagnose blocked path and AccessDenied without opening everything or granting admin; verify secrets are absent from source. | L12–20, L25–27, L81–82 |
| 06 · Persistent data | Customers need orders, accounts and uploaded photos to survive restarts. | Memory vs disk lifecycle, block/file/object access, managed SQL databases/private access, connection handling, simple transactions/indexes, object keys/permissions/versioning, lifecycle/retention, NoSQL use cases, backup vs replication and restore. | Attach/store persistent data; query/write data safely, access scoped object store, test an actual restore and document lost writes/recovery time. | L21–32, L37–40 |
| 07 · Operate and troubleshoot | We must know whether customers are succeeding and fix failures. | Health checks, logs/metrics/traces, basic alerts and service indicators, Linux diagnostics, network/identity/app/database fault isolation, resource/dependency pressure, changes/audit history, patching and incident handling, backups/recovery objectives, cost inventory and teardown. | Diagnose seeded multi-layer faults from observable evidence, verify recovery, write incident and handover notes; no destructive production exercises. | L33–42, L43, L68, L77, L85 |
| 08 · Grow without making it fragile | Traffic increases and failures affect customers. | Vertical/horizontal scaling, load balancer/target health, statelessness/session handling, auto scaling, capacity, cached reads/CDN/origin protection, failure domains, multi-AZ vs multi-region, basic RTO/RPO, architecture/cost trade-offs. | Use toy load measurements and evidence to identify a bottleneck; design or operate a small scaled deployment and demonstrate a failure/recovery trade-off. Never promise unlimited availability through redundancy. | L41–52, L78–80 |
| 09 · New workload shapes | Checkout shouldn't wait for emails, inventory updates or report generation. | Queue/worker, async retries and idempotency, dead-letter handling, simple event/pub-sub vs queues, concurrency limits, containers/registry/scheduler, serverless function/event trigger and API entry, basic workflow and reporting requirements. Understand Kubernetes/stream processing as options, not required full platforms. | Build a bounded local or cloud async task; recover from worker crash/duplicate event, inspect queue health, compare VM/container/function choice. | L53–61, L71–76 |
| 10 · Repeatable infrastructure and releases | The team wants to rebuild the service and ship changes safely. | Infrastructure as code (read/edit a small supplied template earlier, now work with plan/state/drift), environments, Git/CI/CD, tests, versioned artifacts, scoped short-lived pipeline identity, basic release/rollback, database compatibility, secrets and ongoing governance. | Rebuild from repo using one IaC reference implementation (e.g. Terraform/OpenTofu or provider-native starter), execute pipeline and smoke tests, roll back or repair a failed deployment. | L20, L62–70 |
| 11 · Cloud engineer capstone | Another engineer must own a new service with clear constraints. | Integrate architecture, network, identity, data, recovery, observability, delivery, costs and security. Explain alternatives and limits. Instructor-supported worked designs; interview/role mapping optional. | A reproducible repo, architecture and trust-boundary diagram, successful deployment and rollback/restore evidence, incident report, cost estimate, safe cleanup, and a handover someone else can follow. Use a fresh requirements brief so a copied TinyShop walkthrough isn't the only evidence. | L70, L77–85 |

The numbered stages are stable proposed curriculum IDs, not a commitment to a fixed number or duration of pages. Revisit skills at higher complexity once the learner has a reason to use them. Security and cost are recurring concerns, not postponed until the end. Original topics that exceed junior-level depth (for example cross-region routing strategy, hybrid data migration, advanced analytics pipelines, dedicated connectivity, enterprise governance) retain introductory context or worked comparisons in the spine and deeper tasks in branches.

## Depth boundaries

Maintain a concept coverage register as we write each stage:
- Introduce: explain and visualize the concept once it has a purpose.
- Core working competence: what a junior engineer should be able to interpret, configure or diagnose safely with docs and guidance. Implement a realistic lab or worked troubleshooting scenario where this is a task, not trivia.
- Specialist depth: more complex requirements, variants, protocols, performance, failure modes, design and operational competence. Define a branch prerequisite, expected capability and practical endpoint at the time the core concept is mapped, but author detail later.
- A concept may be introduced at one stage, practiced at another and re-used in a capstone. Optional branch links do not gate the spine. Core learners should not need to complete a specialization to solve a core task.

| Concept | Introduced | Core working competence | Deeper branch |
|---|---|---|---|
| IP & subnetting | 02 | Identify address/interface/gateway, read CIDR and route; plan a small non-overlapping subnet, diagnose unreachable path (05). | Networking: address math and VLSM, IPv6, routing policy, peering/transit, hybrid paths and packet analysis. |
| Reachability | 01–02 | Distinguish loopback, app bind, allowed traffic and routes; test each boundary without indiscriminate exposure. | Networking/security: NAT variants, complex policy routes, private service connectivity, segmentation and threat modeling. |
| Processes & Linux | 01, 04 | Start/stop service, inspect permissions/listeners/logs, reboot/verify and patch safely (07). | Linux: filesystem internals, users/groups/ACL, service dependency, resource limits, kernel/network debugging. |
| Identity | 03, 05 | Interpret permissions and trust, scope role and temporary credentials, reject unintended access, troubleshoot denial. | Security: federation, cross-account policy, KMS, incident forensics, governance and compliance. |
| Data | 06 | Select storage, scoped access, connect/query, verify durability and restore. | Data: transactions/isolation, query plans, replication, partitioning, migrations and pipelines. |
| Observability | 04, 07 | Locate actionable logs/metrics, correlate events, alert and investigate, record evidence. | SRE: telemetry design, SLI/SLO/error budgets, tracing, on-call, incident simulation and resilience experiments. |
| Containers / serverless | 04, 09 | Run a versioned container, understand lifecycle, logs and secure config; understand event trigger and failure/retry. | Platform: orchestration, scaling, networking/storage, pod/workload security, multi-service delivery. |
| IaC & releases | 05, 10 | Read plan, parameterize resources, run CI test/deploy with least privilege and rollback/verify. | DevOps: state locking, modules, drift, multi-env, GitOps, release/canary and policy controls. |
| Costs | 03 and ongoing | Estimate bill, choose right size, identify idle resources and verify cleanup; explain data/retention costs. | FinOps: allocation, forecasts, commitments, unit economics, governance and optimization under constraints. |

## Specialist skeletons (plan now, author as needed)

Each branch repeats the same pedagogy as the core: a practical scenario unfolds, new constraints create learning questions, guided small lessons build a system, then real/controlled labs and increasingly independent tasks. Branches may reuse existing TinyShop components or introduce a new workplace scenario when that teaches transfer. Build one coherent course at a time, not hundreds of standalone visual demos.

| Branch ID | Entry / prerequisite | Provisional modules (sequence) | Exit project |
|---|---|---|---|
| NET · Networking | Core 01–02; deeper cloud portions after 05 | Local addresses & packet paths; subnetting/CIDR & IPv6; DNS/DHCP; TCP/UDP & troubleshooting; routes/NAT; cloud subnets/security rules; peering/private endpoints; hybrid/VPN & resilient routing | Diagnose a segmented multi-network system and document least-exposure design, traces and tests. |
| OPS · Linux & systems | Core 01; 04 helpful | Terminal/files; identities/permissions; processes/signals; services/config/logs; storage/filesystems; package/patch; resource & listener diagnostics; hardening/automation | Deploy and repair a service on an isolated Linux host with runbook and least privilege. |
| SEC · Cloud security & IAM | Core 05, 07 | Threat boundaries; authn/authz & policy evaluation; workload identity; federation/multi-account; key/secret lifecycle; layered network/app protection; detection/audit; remediation/recovery | Review and harden a supplied workload; show denied actions, audit findings and scoped remediation. |
| DATA · Storage & data engineering | Core 06, 09 | Data lifecycles; object/block/file patterns; SQL consistency/transactions; queries/indexes/capacity; replicas and restore; NoSQL modeling; event ingestion; file-to-report pipeline; migration/validation | Secure durable data path and bounded reporting/migration lab with restore and evidence. |
| RES · Reliability & distributed systems | Core 07–09 | Signals & SLOs; failures/recovery; load/queueing; replication & consistency; state/transactions & idempotency; caching; resilience and disaster recovery; incident exercises | Diagnose and recover from seeded failures; measure service behavior and justify resilience trade-offs. |
| PLAT · DevOps & platform engineering | Core 04, 09–10 | Build artifacts/images; CI; workload identity; IaC state/modules/environments; release patterns; container scheduling/Kubernetes; secrets/policy; GitOps & operations | Reproducible service delivery with tests, rollback, scoped permissions and a runbook. |
| FIN · FinOps | Core 03, 06, 08, 10 | Billing & tags; compute & demand; storage & data transfer; forecasts & unit economics; purchasing models / interruption; cost/resilience review | Analyze a supplied bill and propose measurable savings without violating service requirements. |
| ARCH · Architecture & provider overlays | Core 11; selected specialist modules for deeper roles | Requirements and trade-offs; connected system design; security and resilience; migration and governance; service selection; architecture reviews; AWS/Azure/GCP implementations and certification mappings | Defend an architecture decision record and implement/validate a bounded representative system. |

These are candidate courses, not commitments to eight simultaneous production efforts. Combine or split them after validation. Keep provider certification overlays separate from the teaching sequence. Role requirements should be periodically checked against recent job descriptions; this document is a working curriculum hypothesis, not validated market evidence.

## Coverage and production workflow

Create a stable topic record for each stage as it is developed:
```
concept_id: NET.REACHABILITY.BINDING
first_introduction: stage-02
core_task: identify why a local listener cannot receive a remote request
core_prerequisites: APP.HOST, APP.PROCESS, NET.IP, NET.PORT
core_evidence: inspect a supplied listener + test an intended local path
core_depth: explain; interpret; configure in controlled lab; diagnose one seeded fault
branch: NET / listener, address family, filtering and route troubleshooting
branch_prerequisite: stage-02
branch_exit_task: diagnose a multi-interface and policy-routed service safely
status: planned
```

For each stage:
1. Write the full conceptual/event sequence, including what works, what fails, exposure/security, cost/operational consequences, verification and next requirements. Break it into one-question micro-lessons. Do not introduce unexplained terminology.
2. Complete the coverage register: what is core versus specialist; prerequisites and branch entry/exit. Mark any intentional deferrals with the lesson or branch that teaches them, rather than quietly skipping them.
3. Write the real task and evidence criteria before implementing visuals. Supply a safe low-cost or local alternative; teach teardown as part of the lab where relevant.
4. Build and test the micro-lessons, review technical accuracy, review on phone and with learners. Adjust pacing/sequence before expanding. Validate transfer through the lab, without mandatory grades or gates.
5. Keep the skeleton of the associated specialization updated. Author its complete curriculum only when its core boundary has stabilized and there is demand for that branch.

For the next iteration, implement stages 01–02 as the first narrative pilot (guided TinyShop story from localhost to local network to the question of outside access). Keep stage 03 cloud foundations sketched; do not jump to a full AWS deployment until the local mental model and learning experience have been reviewed. Preserve the existing L02 prototype and micro-lesson draft as comparison points.

