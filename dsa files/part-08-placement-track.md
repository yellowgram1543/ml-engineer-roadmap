# THE PLACEMENT TRACK

**Online assessments · Aptitude · Contests · Debugging · HLD primer · Resume · OA extras**

> **How to use this file.** It runs alongside Phases A–E. It does not take study days: it uses the weekly review day and about 20 minutes a day. It matters most for campus placement, where an online test and an aptitude round filter candidates before any interview.

**Who needs what:**

| Role | §1 Online assessments | §2 Aptitude | §3 Contests | §4 Debugging | §5 HLD primer | §6 Resume & pitch | §7 OA extras |
|---|---|---|---|---|---|---|---|
| **SDE (campus placement)** | **required** | **required** | **required** | **required** | **required** | **required** | recommended |
| **SDE (lateral / off-campus)** | **required** | skip | recommended | **required** | **required** | **required** | optional |
| **ML Engineer** | **required** | campus only | recommended | **required** | light (ML SD primary) | **required** | optional |
| **Applied Scientist** | yes | campus only | optional | **required** | light (ML SD primary) | **required** | optional |

---

## §1 — Online assessments (OA)

**Format.** Timed, proctored, automated grading against hidden test cases. Most campus drives reject 70–85% of candidates here before a human ever reads their resume.

### 1.1 Platform format matrix

| Platform | Typical length | Scoring & test cases | Extra sections | Proctoring & gotchas |
|---|---|---|---|---|
| **HackerRank** | 2–3 problems · 60–90 min | Partial marks per hidden test case | Sometimes 5–10 CS/SQL MCQs | Copy-paste blocked; stdout must match exact whitespace |
| **HackerEarth** | 2–3 problems · 75–90 min | Partial marks per test case | Quantitative / CS MCQs common | Must read raw stdin manually; fast I/O needed for N ≥ 10⁵ |
| **Codility** | 2–3 problems · 90–120 min | Correctness + Performance split (50/50) | Rarely MCQs | Strict O(n log n) performance tests; no visible hidden cases |
| **Mettl / SHL** | 2–3 problems · 60–90 min | Full/partial test-case pass | Heavy aptitude + CS MCQs | Strict tab-switch & webcam monitoring |
| **CodeSignal (GCA)** | 4 problems · 70 min | Weighted 300–850 score (Q1/Q2 easy, Q3 impl, Q4 hard) | None | Q3 is heavy implementation; Q4 is algorithmic optimisation |

### 1.2 Fast stdin template (Python 3)

Use `sys.stdin.buffer.read().split()` instead of repeated `input()` calls whenever `N ≥ 10⁵` or there are thousands of test cases (also in Part 07 §2.38):

```python
import sys

def solve() -> None:
    data = sys.stdin.buffer.read().split()
    if not data:
        return
    it = iter(data)
    t = int(next(it))
    out = []
    for _ in range(t):
        n = int(next(it))
        arr = [int(next(it)) for _ in range(n)]
        out.append(str(sum(arr)))
    sys.stdout.write("\n".join(out) + "\n")

if __name__ == "__main__":
    solve()
```

### 1.3 OA execution strategy

- [ ] **Read all problems in the first 4 minutes**, then solve the easiest one first to bank guaranteed points and build momentum.
- [ ] **Submit brute force early for partial marks** when stuck past 15 minutes on a hard problem, then optimise towards full score.
- [ ] **Read constraints before thinking about algorithms** — map `N` directly to the complexity budget (see Part 07 §3.3).
- [ ] **Test edge cases before hitting final submit**: empty/size-1 input, all equal values, negative values, maximum `N`, and modulo `10⁹+7`.
- [ ] **Enforce per-problem clock caps**: on a 90-minute 3-problem OA, never spend more than 20 min on Q1 or 35 min on Q2.
- [ ] **Common OA shapes beyond standard LeetCode**: prefix sums with modulo, greedy + custom sorting, DSU connectivity, binary search on the answer, simple 1D/2D DP, string parsing, and "simulate the rules cleanly".

### 1.4 Simulation schedule & tasks

Starting **Day 45**, run **one full simulated OA on every second weekly review day** (alternating with §3 contests). That gives **6 simulated OAs** before Day 83, plus **2 more inside Block E1** (total 8). Use HackerRank Interview Preparation Kit timed tests, LeetCode Virtual Contests, or CodeChef Starters / Codeforces Div 3 virtual rounds.

1. OA Simulation #1 (Week 8 review day · Day 45–48) — 90 min, 3 problems, no notes.
2. OA Simulation #2 (Week 10 review day) — 90 min, 3 problems, enforce strict per-problem clock.
3. OA Simulation #3 (Week 12 review day) — 90 min, 3 problems, focus on brute-force-first partial credit if blocked.
4. OA Simulation #4 (Week 14 review day) — 90 min, 3 problems, include 1 DP and 1 graph/DSU problem.
5. OA Simulation #5 (Week 16 review day) — 90 min, 3 problems + 15 CS/SQL MCQs.
6. OA Simulation #6 (Week 18 buffer) — 90 min, 3 problems, CodeSignal / HackerRank style.
7. OA Simulation #7 (Block E1) — Full 90-minute company-style OA under proctored conditions.
8. OA Simulation #8 (Block E1) — Full 90-minute company-style OA + immediate upsolve of any missed case.

### 1.5 OA score log (copy this table to track every attempt)

| Date | Platform | Solved (full) | Partial | Time used | What broke |
|---|---|---|---|---|---|
| YYYY-MM-DD | HackerRank / LC Virtual / CF Div 3 | 0 / 3 | 0 / 3 | 90 min | e.g. TLE on Q3 — used `input()` instead of `sys.stdin`, missed `n = 1` |

> **Gate §1.** Two consecutive simulated OAs with at least 2 of 3 problems fully passing within the time limit.

---

## §2 — Aptitude

**Format.** 20 minutes a day from **Day 30** (skip if you are not targeting Indian campus drives). Aptitude is speed-conditioned pattern matching: accuracy under 60–90 seconds per question.

### 2.1 Quantitative aptitude checklist

- [ ] Percentages (successive percentage change, fraction-to-percentage shortcuts).
- [ ] Profit and loss (marked price, discount, dishonest-dealer ratio).
- [ ] Ratio and proportion (compound ratios, partnership shares).
- [ ] Averages and weighted averages (replacement / deviation shortcut).
- [ ] Time and work (LCM total-work method, efficiency ratios).
- [ ] Pipes and cisterns (positive/negative work rates, alternate-hour filling).
- [ ] Time, speed, and distance (relative speed, trains, boats and streams, circular tracks).
- [ ] Simple and compound interest (2-year and 3-year difference formulas, half-yearly compounding).
- [ ] Permutations and combinations (arrangements with constraints, circular permutations, selections).
- [ ] Probability (conditional probability, complementary counting, dice/cards/urns).
- [ ] Number systems (HCF/LCM, divisibility rules 2–13, cyclicity of unit digits, remainder theorem).
- [ ] Mixtures and alligation (cross-ratio method, repeated replacement formula).
- [ ] Ages (ratio shift across time).
- [ ] Data interpretation (bar charts, pie charts, line graphs, tables — approximation before exact division).

### 2.2 Logical reasoning checklist

- [ ] Number and letter series (differences, alternating series, squares/cubes).
- [ ] Coding–decoding (positional shifts, reverse alphabet pairs).
- [ ] Blood relations (family-tree diagramming).
- [ ] Direction sense (coordinate tracking, shadow/turn problems).
- [ ] Seating arrangement (linear, circular, facing inward/outward — anchor the strongest constraint first).
- [ ] Syllogisms (Venn diagrams, "some / all / no / possibility" rules).
- [ ] Classic interview puzzles (weighing coins, Monty Hall, burning ropes, river crossing).
- [ ] Data sufficiency (check Statement I alone, Statement II alone, then combined — never assume).

### 2.3 Verbal ability checklist

- [ ] Reading comprehension (main idea, tone, inference — read questions first).
- [ ] Sentence correction (subject–verb agreement, modifiers, parallelism, tense consistency).
- [ ] Para-jumbles (find mandatory pairs, opening topic sentence, pronoun antecedents).
- [ ] Fill in the blanks (contextual contrast words: although, however, whereas).
- [ ] Synonyms and antonyms (root words, elimination by tone).

### 2.4 Method, resources & mock log

- **Daily drill (20 min):** topic-wise timed sets of **15 questions in 20 minutes**; maintain a one-page formula sheet and a short error log of slow questions.
- **Weekly mock:** one mixed **60-question / 60-minute** aptitude mock on the review day.
- **Resources:** IndiaBix (free, topic-wise practice), R. S. Aggarwal's *Quantitative Aptitude* and *A Modern Approach to Verbal & Non-Verbal Reasoning*, and company-specific previous papers (PrepInsta / FacePrep).

| Date | Mock source | Quant | Logical | Verbal | Total % | Time used | Weakest topic to drill |
|---|---|---|---|---|---|---|---|
| YYYY-MM-DD | Mixed 60-Q Mock | / 25 | / 20 | / 15 | % | 60 min | e.g. Seating arrangement & DI speed |

> **Gate §2.** 3 mixed mocks at ≥ 75% within time.

---

## §3 — Contests

**Format.** Starting **Day 40**, run **one rated or virtual contest a week** (LeetCode Weekly / Biweekly, or Codeforces Div 3 / Div 4) on the weekly review day, alternating with §1 OAs.

### 3.1 Contest discipline

- [ ] **Optimise for speed and composure under pressure, not rating.** Treat every contest as a live screening round.
- [ ] **No pausing the clock, no peeking at tags.** Read Q1 and Q2 cleanly, verify edge cases locally before submitting to avoid 5-minute wrong-answer penalties.
- [ ] **Mandatory upsolve:** within 24 hours of every contest, upsolve **one unsolved problem** immediately above your level and add it to the weakness ledger (D+2, D+7, D+21).
- [ ] **Post-contest audit:** record why you lost time (reading misinterpretation, wrong complexity, off-by-one bug, or missing pattern).

> **Gate §3.** Solve the first 2 problems of a LeetCode weekly contest within 30 minutes, 3 weeks in a row.

---

## §4 — Debugging and dry-running

**Format.** Interview editors rarely have a step-debugger. Candidates who trace code systematically with a variable table pass; candidates who guess-and-patch fail.

### 4.1 Debugging checklist

- [ ] Dry-run a solution on a 4–6 element input using a **variable table** (one column per variable/pointer, one row per iteration).
- [ ] Design a 7-case edge suite before running code: empty, single element, all equal, negatives, duplicates, maximum size, and overflow/modulo.
- [ ] Recognise the six classic interview bugs on sight: off-by-one (`<` vs `<=`), wrong loop bound, mutated input parameter, shallow 2D copy (`[[0]*n]*m`), missed visited marking on enqueue, and negative integer division (`-7 // 2 == -4`).
- [ ] Read Python stack traces bottom-up (exception type → offending line → caller frame) in under 10 seconds.
- [ ] Avoid chaotic `print()` debugging in interviews: narrate your dry-run state transitions aloud instead.

### 4.2 Find-the-bug drills (10 rounds)

Take 10 of your own past accepted solutions, inject one subtle bug into each (wrong boundary, flipped comparison, missing base case, shallow copy, wrong pop order), wait 3 days (or swap with a study partner), and locate the bug by dry-running only — **5 minutes max per drill**:

1. Bug drill #1 — Binary search lower/upper bound (inject off-by-one in `mid` or `hi`).
2. Bug drill #2 — Sliding window (inject wrong shrink condition or stale counter update).
3. Bug drill #3 — Linked list reversal / splice (inject wrong pointer reassignment order).
4. Bug drill #4 — Monotonic stack (inject missing sentinel or wrong `<` vs `<=`).
5. Bug drill #5 — Binary tree recursion (inject wrong base-case return value for negatives).
6. Bug drill #6 — Backtracking with duplicates (inject broken dedupe skip condition).
7. Bug drill #7 — Multi-source BFS (inject visited marked on dequeue instead of enqueue).
8. Bug drill #8 — Dijkstra / Bellman–Ford (inject missing stale-entry skip or in-place relaxation).
9. Bug drill #9 — 0/1 Knapsack 1D (inject forward capacity loop instead of backward).
10. Bug drill #10 — 2D DP grid (inject `[[0]*n]*m` shallow row aliasing or bad first row/col init).

> **Gate §4.** Dry-run any of your Part 07 templates on a fresh input without running code, and get the right output.

---

## §5 — HLD primer (fresher level)

**Format.** 30–45 minutes. Freshers and SDE-1 candidates are not expected to design Google Spanner; they are expected to structure requirements, compute back-of-the-envelope numbers, pick sensible components, and defend 2–3 trade-offs cleanly.

### 5.1 Core building blocks

| Component | What it does | Key concept / trade-off to state |
|---|---|---|
| **Load balancer** | Distributes traffic across stateless app servers (L4 TCP vs L7 HTTP) | Health checks, round-robin vs least-connections; eliminates single server bottleneck |
| **Cache (Redis / Memcached)** | Serves hot reads in < 1 ms from RAM | Cache-aside vs write-through; eviction (LRU/LFU); TTL + invalidation thundering herd |
| **CDN** | Caches static assets (images, JS, video) at edge PoPs near users | Cuts origin bandwidth & latency; push vs pull; versioned URLs for invalidation |
| **SQL vs NoSQL** | Relational ACID tables vs key-value / document / wide-column stores | SQL for strict schema, joins & transactions; NoSQL for horizontal write scale & flexible schema |
| **Replication** | Copies data to followers for availability and read scaling | Sync (zero data loss, higher write latency) vs async (fast writes, replication lag / stale reads) |
| **Sharding & consistent hashing** | Partitions data horizontally across machines | Shard key choice prevents hot partitions; consistent hashing with virtual nodes minimises key movement on resize |
| **Message queue (Kafka / SQS)** | Decouples producers and consumers asynchronously | Absorbs traffic spikes, enables retries + dead-letter queues; at-least-once delivery needs idempotent consumers |
| **Rate limiter** | Caps requests per user/IP/API key to prevent abuse & cascading failure | Token bucket (allows bursts) vs sliding window log/counter; Redis atomic Lua script for distributed counters |
| **Blob storage (S3 / GCS)** | Stores large unstructured files cheaply with 11-nines durability | Pre-signed URLs let clients upload/download directly without proxying bytes through app servers |
| **Monitoring & observability** | Metrics (latency p50/p99, QPS, errors), structured logs, distributed traces | Alert on symptoms (SLO error budget burn), not just CPU percentage |

### 5.2 The 6-step HLD frame (use every time)

1. **Requirements (4 min):** 3–4 functional requirements, 3 non-functional requirements (latency, availability vs consistency, scale/DAU).
2. **Back-of-the-envelope estimates (4 min):** QPS (read vs write ratio), storage over 5 years, bandwidth/cache size.
3. **API design (4 min):** Clean REST endpoints or RPC signatures with key request/response fields and pagination/idempotency keys.
4. **Data model (5 min):** Core tables/collections, primary keys, indexes, and SQL vs NoSQL justification.
5. **High-level diagram (10 min):** Client → CDN/LB → stateless API servers → Cache + DB + Queue + Workers. Walk the read path and write path end-to-end.
6. **Deep dive & trade-offs (10 min):** Pick 2 bottlenecks (hot keys, sharding, consistency, failure modes) and defend concrete trade-offs.

### 5.3 Four rehearsed fresher designs

#### Design 1 — URL Shortener (TinyURL)
- **Requirements:** Shorten long URL to 7-char alias; redirect `GET /{code}` in < 20 ms p99; 100M writes/month (~40 write QPS), 100:1 read-heavy (~4K read QPS); optional expiry.
- **API:** `POST /api/v1/urls { long_url, expires_at? } → { short_url }`; `GET /{code} → 302 Found (Location: long_url)`.
- **Data model:** `urls(short_code PK, long_url, created_at, expires_at)`. 7 base62 chars = `62⁷ ≈ 3.5 trillion` unique codes. ~500 bytes/row → ~3 TB over 5 years.
- **High-level diagram:** Client → LB → URL Service → Redis cache (80/20 rule: cache hot 20% mappings) → Sharded SQL / DynamoDB + ZooKeeper/Snowflake counter range allocator (each app server claims a block of 1M IDs and base62-encodes locally).
- **3 trade-offs:** (1) **301 vs 302 redirect** — 301 is browser-cached (less server load) but breaks click analytics; 302 hits server every time (enables analytics). (2) **Counter + Base62 vs MD5 hash** — counter guarantees zero collisions without DB lookup; MD5 needs collision retries. (3) **Pre-allocated ID ranges** — avoids single-DB auto-increment contention at the cost of small unused ID gaps on crash.

#### Design 2 — Distributed Rate Limiter
- **Requirements:** Enforce per-user / per-API-key quotas (e.g. 100 req/min); < 5 ms overhead; accurate across multiple API gateway instances; return `429 Too Many Requests` with `Retry-After`.
- **API:** Gateway middleware `allow(client_key, endpoint_rule) → { allowed: bool, remaining: int, reset_ts: int }`.
- **Data model:** Redis keys `rl:{rule}:{client_key}` storing token count + last refill timestamp (Token Bucket) or sorted set of timestamps (Sliding Window Log).
- **High-level diagram:** Client → API Gateway (rate-limiter middleware) → Redis cluster (atomic Lua script executes read-refill-decrement in one round trip) → downstream services. Rules stored in config DB and cached locally in gateway memory.
- **3 trade-offs:** (1) **Token bucket vs fixed window** — fixed window suffers 2× burst at boundary edges; token bucket smooths steady rate while allowing bounded bursts. (2) **Fail-open vs fail-closed** when Redis is down — fail-open preserves availability for legitimate users; fail-closed protects fragile downstream DBs. (3) **Strict atomic Redis Lua vs local in-memory batch sync** — Lua gives tight global accuracy with 1 network hop; local batching cuts Redis QPS 10× at the cost of slight over-admission.

#### Design 3 — 1-to-1 Chat App (WhatsApp / Messenger)
- **Requirements:** Real-time 1-to-1 messaging with < 200 ms delivery, sent/delivered/read receipts, offline message storage, message history sync across devices; 50M DAU.
- **API:** Persistent WebSocket connection `ws://chat/connect` (`send_msg { client_msg_id, to_user, body }`, `ack { msg_id, status }`); REST `GET /conversations/{id}/messages?before_id=...` for history.
- **Data model:** `messages(conversation_id PARTITION KEY, message_id CLUSTERING KEY DESC, sender_id, body, status, created_at)` in wide-column store (Cassandra / DynamoDB) for fast range scans; Redis `user_session:{user_id} → gateway_server_id`.
- **High-level diagram:** Client A ⇄ Chat Gateway 1 (WebSocket) → Message Service → persists to DB + looks up Client B's gateway in Redis → pushes to Chat Gateway 2 → Client B (or pushes to Notification Service via Kafka if B is offline).
- **3 trade-offs:** (1) **WebSockets vs HTTP long polling** — WebSockets cut header overhead and enable true bi-directional push, but require stateful gateway connection tracking. (2) **Client-generated UUID / Snowflake IDs** — ensures idempotency on retry and total ordering per conversation without clock-skew bugs. (3) **Wide-column store vs relational SQL** — chat history is append-heavy with sequential partition reads, matching LSM-tree storage cleanly.

#### Design 4 — News Feed (Twitter / Instagram Home Timeline)
- **Requirements:** Publish posts (text/media), follow users, fetch home timeline ranked reverse-chronologically in < 200 ms p99; 100M DAU, heavily read-dominated.
- **API:** `POST /api/v1/posts { text, media_url? }`; `POST /api/v1/follow { target_user_id }`; `GET /api/v1/feed?cursor=...&limit=20`.
- **Data model:** `posts(post_id PK, author_id, content, created_at)`, `follows(follower_id, followee_id)` (indexed both ways), and per-user Redis list `feed:{user_id}` storing the latest ~500 `post_id`s.
- **High-level diagram:** Write path: Post Service saves post → publishes event to Kafka → Fan-out Workers push `post_id` to followers' Redis feed caches. Read path: Feed Service reads `post_id` list from Redis → hydrates post/author objects from Post Cache / DB + merges celebrity posts on read.
- **3 trade-offs:** (1) **Fan-out on write vs fan-out on read (hybrid)** — fan-out on write gives O(1) fast reads for normal users, while celebrities (millions of followers) use fan-out on read to avoid massive write amplification. (2) **Store only `post_id`s in feed cache** — keeps RAM small and avoids stale edits/deletions at the cost of one hydration batch lookup. (3) **Cursor pagination vs offset pagination** — cursor (`before_post_id`) stays O(log n) and avoids duplicate/skipped posts as new items arrive.

> **Gate §5.** Present the URL shortener in 20 minutes, including a capacity estimate.

---

## §6 — Resume and project pitch

**Format.** Your resume buys the OA/screen; your 60-second project pitch sets the ceiling for the first 10 minutes of every technical round.

### 6.1 Fresher resume checklist

- [ ] **Strictly one page** — zero exceptions for freshers and < 5 YoE candidates.
- [ ] **Quantified project bullets** using Action + System/Tech + Measurable Result (latency, throughput, accuracy delta, users, or benchmarked speedup — never vague "worked on").
- [ ] **Skills section mirrors the target job description** — list only languages, frameworks, and databases you can defend live in an interview.
- [ ] **No skill rating bars, star icons, or multi-column Canva gimmicks** — single-column, selectable-text, ATS-friendly PDF (LaTeX / Jake's Resume style).
- [ ] **Every project has a clickable GitHub link** with a clean README, architecture diagram, and reproducible run command.

### 6.2 The 60-second project pitch formula

Prepare and rehearse one tight 60-second pitch for each of your top 2 projects:

1. **Problem (10s):** What concrete problem existed and why existing tools/baselines fell short.
2. **Your role (10s):** Exactly what *you* designed and owned end-to-end.
3. **Hardest technical decision (20s):** One real bottleneck or trade-off (e.g. indexing strategy, race condition, memory cap, latency budget) and why you chose X over Y.
4. **Result (10s):** Concrete numbers (p99 latency, F1/NDCG lift, test coverage, cost drop).
5. **What you'd change (10s):** One honest architectural improvement you would make at 10× scale.

*Cross-reference:* For the complete profile, resume, GitHub surface, and recruiter screening playbook, see **ML Roadmap Level 17.7 (Profile, Resume & Screening Surface)** — do not duplicate that work.

> **Gate §6.** Resume reviewed by one senior or peer; project pitch recorded and under 90 seconds.

---

## §7 — OA extras (optional, for harder online tests)

**Format.** Optional, high-leverage algorithms that rarely appear in standard phone screens but regularly decide Q3/Q4 on tough online tests (Google OA, Uber, Atlassian, Quant/HFT).

### 7.1 The five OA extras

- **Fenwick tree (Binary Indexed Tree):** supports point updates and prefix-sum queries in `O(log n)` using `i += i & -i` (update) and `i -= i & -i` (query), in 15 lines of code — half the code of a segment tree (Template §2.39).
- **Bridges and articulation points (Tarjan's algorithm):** single DFS tracking discovery time `disc[u]` and lowest reachable ancestor `low[u]`. An edge `(u, v)` is a bridge iff `low[v] > disc[u]`; a non-root node `u` is an articulation point iff `low[v] >= disc[u]` for some child `v` (Template §2.40).
- **Euler path (Hierholzer's algorithm):** traverses every *edge* exactly once in `O(E log E)` (or `O(E)` without lexical sorting). Pop edges greedily from an adjacency list/heap and append the vertex to the path in post-order, then reverse.
- **String hashing (polynomial rolling hash & double hashing):** maps any substring `s[l..r]` to an integer hash in `O(1)` after `O(n)` prefix precomputation; pair with binary search on answer length, and use two independent moduli (`10⁹+7`, `10⁹+9`) to kill birthday collisions.
- **Meet in the middle:** when `n ≤ 40` (`2⁴⁰` is impossible, `2²⁰ ≈ 10⁶` is easy), split the array in half, enumerate all `2^(n/2)` subset sums on each side, sort the right half, and binary-search/two-pointer the complement.

### 7.2 OA extras practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Medium | Range Sum Query – Mutable (LC 307) | Fenwick tree (BIT) point update and prefix query | 25 min |
| Hard | Critical Connections in a Network (LC 1192) | Tarjan DFS discovery and low-link bridge check | 35 min |
| Hard | Reconstruct Itinerary (LC 332) | Hierholzer Eulerian path with min-heap lexical order | 35 min |
| Hard | Longest Duplicate Substring (LC 1044) | Binary search on length + polynomial rolling hash | 45 min |
| Hard | Partition Array Into Two Arrays to Minimize Sum Difference (LC 2035) | Meet in the middle grouped by subset size + bisect | 45 min |

> **Gate §7.** Fenwick tree and Tarjan's bridges written from memory once.
