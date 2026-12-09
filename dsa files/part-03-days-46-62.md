# PHASE C — GRAPHS, GREEDY, BITS

**DSA 100-Day Plan · Days 46–62 · Blocks C1–C6**

> **Phase goal.** The phase that separates candidates. Graphs are the most common "second round" topic and the one most people avoid until it is too late. By Day 62 you can look at any connectivity, ordering, or shortest-path problem and pick BFS, DFS, topological sort, union-find, Dijkstra, or Bellman-Ford in under a minute — and justify it — plus own greedy exchange arguments, bit tricks, number theory, and randomisation.

---

## Phase dashboard

| Item | Details |
|---|---|
| **Phase** | C — Graphs, greedy, bits |
| **Days** | 46–62 |
| **Blocks** | C1 tries and backtracking II · C2 graph traversal · C3 union-find and MST · C4 shortest paths · C5 greedy and intervals · C6 bit manipulation, number theory, and randomisation |
| **New problems** | 66 |
| **Checkpoint** | Day 62 — 120 minutes, 3 problems |
| **Outcome** | Implement BFS, DFS, topological sort, DSU, and Dijkstra from memory; recognise the six graph signals; defend greedy choices with an exchange argument; and reproduce core bit, number-theory, and sampling templates cold. |

**Prerequisites.** Phase B gate passed. You must be fluent with recursion, queues, and heaps before starting graphs — trying to learn Dijkstra while shaky on heaps is the most common reason this phase fails.

---

## Block C1 — Tries and backtracking II · Days 46–48

**Objective.** Add the last two data-structure tools: a prefix tree for string search, and the harder backtracking variants where the pruning *is* the problem.

### Pattern card — trie

| Operation | Cost | Notes |
|---|---|---|
| Insert | O(L) | one node per character |
| Search exact | O(L) | must check `is_word` at the end |
| Prefix search | O(L) | stop early; everything below is a match |
| Wildcard search | O(26^dots · L) | DFS over children |
| Bitwise trie | O(bits) | maximum XOR in O(n · 32) |

### Learn — checklist

- [ ] **Concept** — Explain a trie: a prefix tree where each edge is a character and words share prefixes.
- [ ] **Operations** — State insert/search/prefix as O(L), space as O(total characters), and dict vs 26-array children in Python.
- [ ] **Templates** — Write `insert`, `search` and `startsWith` (the only difference is the `is_end` check).
- [ ] **Templates** — Write wildcard search (branch over all children at a `.`).
- [ ] **Templates** — Write a bitwise trie for maximum XOR (take the opposite bit greedily).
- [ ] **Variants** — Recognise the triggers: "prefix", "autocomplete", "many words + a grid", "maximum XOR pair".
- [ ] **Variants** — Use a trie combined with grid DFS, removing found words to prune.
- [ ] **Variants** — Use pre-recursion pruning with constraint sets and ordering (Sudoku sets; sorting descending for partition problems).
- [ ] **Variants** — Use early length and value validation when partitioning a string into fixed segments (e.g. 4 segments, 0–255, no leading zeros).
- [ ] **Pitfalls** — Avoid forgetting `is_end`, returning early before all words are found, or failing to restore the grid cell.
- [ ] **Proof** — State trie + grid complexity, O(cells × 4^L) bounded by the trie, and why the trie makes it tractable.

### Concept drill

| Question | Answer |
|---|---|
| Why does a trie beat a hash set for prefix queries? | A hash set cannot answer "which words start with X" without scanning |
| What makes wildcard search exponential? | Each dot branches over all children |
| Word Search II: why remove a word after finding it? | It prevents duplicate results and prunes the subtree |
| Bitwise trie: how do you maximise XOR? | At each bit, prefer the opposite child if it exists |
| Sudoku: what are the three constraint sets? | Rows, columns, and 3×3 boxes |
| Why sort descending in partition problems? | Larger elements fail faster, so pruning triggers earlier |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Medium | Implement Trie (Prefix Tree) (LC 208) | TrieNode with children dict and isEnd flag | 25 min |
| Medium | Design Add and Search Words (LC 211) | Wildcard '.' branches over all children | 30 min |
| Medium | Replace Words (LC 648) | Walk trie until shortest root prefix found | 25 min |
| Medium | Rat in a Maze Problem (GFG / Backtracking) | Backtracking 4-direction path discovery | 25 min |
| Medium | M-Coloring Problem (GFG / Backtracking) | Backtracking vertex coloring check | 25 min |
| Medium | Word Break II (LC 140) | Trie / memoized DFS sentence construction | 35 min |
| Hard | Sudoku Solver (LC 37) | Row, col, and 3x3 box constraint sets | 45 min |
| Hard | Word Search II (LC 212) | Prefix trie + grid DFS with tree pruning | 45 min |
| Hard | Partition to K Equal Sum Subsets (LC 698) | Sort descending + bucket filling DFS · sort descending; skip equal failures | 40 min |
| Hard | Maximum XOR of Two Numbers in an Array (LC 421) | Bitwise binary trie maximum search | 35 min |

### What interviewers probe

- Why does pruning empty leaf branches in Word Search II dramatically improve runtime on large dictionaries?
- Compare the memory footprint of a trie using a 26-element array versus a dictionary when the alphabet is Unicode or sparse.
- In Maximum XOR of Two Numbers (LC 421), why do we insert bits from MSB (bit 30) down to LSB (bit 0)?
- In Sudoku Solver, how does choosing the empty cell with the fewest remaining candidates (MRV heuristic) speed up backtracking?

> **Gate C1.** Trie, wildcard search, and Word Search II written cold. You can state why the trie makes Word Search II tractable where a per-word scan would time out. Sudoku Solver backtracks without revisiting a failed constraint twice at the same level.

---

## Block C2 — Graph traversal · Days 49–52

**Objective.** The core of the phase. Build the graph, choose the traversal, and know the six signals that map a problem statement to an algorithm.

### Pattern card — choosing the traversal

| Signal in the statement | Algorithm | Complexity |
|---|---|---|
| "minimum steps / fewest moves", unweighted | BFS | O(V + E) |
| "connected components / regions" | DFS or BFS or DSU | O(V + E) |
| "can you finish / valid order" | topological sort (Kahn or DFS) | O(V + E) |
| "any path at all" | DFS | O(V + E) |
| "bipartite / two-colouring" | BFS with colours | O(V + E) |
| "detect a cycle" | DFS colours (directed) or DSU (undirected) | O(V + E) |
| "grid with obstacles" | BFS on cells | O(mn) |
| "cheapest / weighted" | Dijkstra (non-negative), Bellman-Ford (negative) | see C4 |

### Learn — checklist

- [ ] **Concept** — Explain vertices, edges, directed/undirected, weighted, connected component and DAG.
- [ ] **Operations** — Choose between adjacency list (O(V+E) space, fast neighbours), adjacency matrix (O(V²) space, O(1) edge check) and edge list per problem.
- [ ] **Templates** — Write an adjacency list builder from an edge list, deciding directed vs undirected before coding.
- [ ] **Templates** — Write BFS with levels, and multi-source BFS by seeding every source.
- [ ] **Templates** — Write recursive and iterative DFS, with visited marked on entry.
- [ ] **Templates** — Write grid traversal (direction deltas, bounds, in-place marking).
- [ ] **Templates** — Write topological sort with Kahn's algorithm (which also detects cycles) and with DFS post-order.
- [ ] **Variants** — Recognise the triggers: "islands/regions", "can all courses be finished / give an order", "connected?", "split into two groups", "copy the graph", "flip regions not touching the border".
- [ ] **Variants** — Use three colours for directed cycle detection, and a non-parent visited neighbour for undirected graphs.
- [ ] **Variants** — Use 2-colour BFS to check bipartiteness.
- [ ] **Variants** — Use boundary-first marking for "regions not connected to the edge".
- [ ] **Pitfalls** — Avoid assuming connectivity (loop over all nodes) and watch recursion depth on large grids.
- [ ] **Proof** — State O(V + E), and what V and E are for a grid (V = mn, E ≈ 4mn).

### Concept drill

| Question | Answer |
|---|---|
| Why does BFS give the shortest path only in unweighted graphs? | It explores in order of edge count, not cost |
| Kahn's algorithm: how do you detect a cycle? | The produced order has fewer than V nodes |
| Directed cycle detection: why three colours? | Two colours cannot distinguish "back edge" from "cross edge" |
| Multi-source BFS: what changes? | Enqueue all sources at distance 0 before the loop |
| Why is `O(V+E)` and not `O(V·E)`? | Each vertex enters the frontier once and each edge is scanned once |
| Surrounded Regions: why start from the boundary? | It finds the regions that must *not* be flipped |
| When does DSU beat DFS for components? | Incremental connectivity or repeated union queries |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Medium | Number of Islands (LC 200) | Grid DFS/BFS sink visited land cells | 20 min |
| Medium | Max Area of Island (LC 695) | Recursive component area counting | 20 min |
| Medium | Flood Fill (LC 733) | Connected cell color mutation DFS | 15 min |
| Medium | Clone Graph (LC 133) | Visited hashmap mapping old node to new · old→new map, then copy neighbours | 25 min |
| Medium | Is Graph Bipartite? (LC 785) | 2-color BFS/DFS odd-cycle conflict test | 25 min |
| Medium | Course Schedule (LC 207) | Directed cycle detection (3-state coloring) | 25 min |
| Medium | Course Schedule II (LC 210) | Kahn's algorithm with indegree queue | 30 min |
| Medium | Surrounded Regions (LC 130) | Reverse DFS boundary-connected marking | 30 min |
| Medium | Pacific Atlantic Water Flow (LC 417) | Dual ocean inward reachable DFS | 35 min |
| Medium | Word Ladder (LC 127) | BFS on intermediate wildcard word states | 40 min |
| Hard | Strongly Connected Components (Kosaraju / GFG) | DFS postorder stack + reverse transpose DFS | 35 min |
| Hard | Alien Dictionary (LC 269) | Lexicographical order topological sort | 45 min |

### What interviewers probe

- Why does undirected cycle detection only need 2 states (`visited` + `parent`) while directed cycle detection needs 3 colours?
- In Alien Dictionary, what invalid input edge case has no cycle yet still has no valid ordering (`["abc", "ab"]`)?
- In Word Ladder, how does bidirectional BFS cut the search space from `b^d` down to `2 · b^(d/2)`?
- When is an adjacency matrix better than an adjacency list, and what happens to BFS complexity if you use one (`O(V²)` vs `O(V + E)`)?

> **Gate C2.** Number of Islands and Course Schedule II written cold. You can draw the three-colour state diagram for directed cycle detection and explain it without notes. Every graph answer states `O(V+E)` with V and E defined.

---

## Block C3 — Union-find and minimum spanning trees · Days 53–54

**Objective.** The structure that makes connectivity questions trivial, plus the two MST algorithms an SDE interview occasionally asks about.

### Pattern card — DSU

| Operation | Implementation | Amortised cost |
|---|---|---|
| `find(x)` | path compression (iterative or recursive) | α(n) ≈ O(1) |
| `union(a, b)` | union by size or rank | α(n) |
| `connected(a, b)` | `find(a) == find(b)` | α(n) |
| component count | decrement on successful union | O(1) |
| weighted DSU | store a ratio/offset to the parent | α(n) |

### Learn — checklist

- [ ] **Concept** — Explain DSU (disjoint sets with `find`/`union`) and an MST (minimum-weight tree connecting all V vertices with V−1 edges).
- [ ] **Operations** — State "effectively O(1)" per operation via α(n), and why both optimisations are needed for it.
- [ ] **Templates** — Write DSU with path compression and union by size in about ten lines.
- [ ] **Templates** — Write Kruskal (sort edges, union while no cycle forms).
- [ ] **Templates** — Write Prim with a min-heap.
- [ ] **Variants** — Recognise the triggers: "connected after each added edge", "redundant edge", "number of components/provinces", "merge groups sharing an item", "ratios between variables", "minimum cost to connect all".
- [ ] **Variants** — Use DSU to find the first edge whose endpoints are already connected (a redundant connection).
- [ ] **Variants** — Use weighted DSU for ratio queries, or a BFS that does the same job.
- [ ] **Pitfalls** — Avoid unioning raw nodes instead of **roots**; decrement the component count only on a successful union.
- [ ] **Proof** — State the cut property in one line (why Kruskal is correct), when DSU beats traversal (incremental edges), and when it can't help (directed graphs, shortest paths).

### Concept drill

| Question | Answer |
|---|---|
| Path compression: what does it change? | Links nodes directly to the root, flattening future finds |
| Union by size: why does it matter if you already compress? | It bounds the tree height before compression kicks in |
| Kruskal versus Prim? | Kruskal sorts edges globally (sparse graphs); Prim grows a single tree (dense graphs) |
| Why is DSU wrong for directed connectivity? | Union is symmetric; direction is lost |
| Redundant Connection: what is the invariant? | A forest on n nodes has n−1 edges; the first edge that closes a cycle is the answer |
| Evaluate Division: what does the DSU weight represent? | The ratio from the node to its parent |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Medium | Number of Provinces (LC 547) | DSU component counting on adjacency | 20 min |
| Medium | Redundant Connection (LC 684) | DSU cycle detection on first closed edge | 25 min |
| Medium | Accounts Merge (LC 721) | Union by shared email address · union by email, group by root, sort | 35 min |
| Medium | Number of Connected Components (LC 323) | DSU decrement on successful union | 20 min |
| Medium | Evaluate Division (LC 399) | Weighted DSU ratios or graph BFS | 40 min |
| Medium | MST using Prim's Algorithm (GFG / LC 1584 Var) | Priority queue growing tree from seed | 30 min |
| Medium | Min Cost to Connect All Points (LC 1584) | Kruskal's algorithm with sorted edges + DSU | 35 min |
| Medium | Satisfiability of Equality Equations (LC 990) | Union equality pairs, verify inequality | 30 min |
| Hard | Redundant Connection II (LC 685) | Directed two-parents and cycle case logic | 45 min |
| Hard | Optimize Water Distribution in a Village (LC 1168) | Virtual well source node + Kruskal MST | 40 min |

### What interviewers probe

- What is the complexity of DSU with path compression alone (no union by rank), versus both optimisations together?
- Can DSU answer "delete an edge and check connectivity" directly? How do offline queries solve deletions (process queries in reverse)?
- Compare Kruskal and Prim on a dense graph where `E ≈ V²`: why does Prim's O(V²) array variant beat Kruskal's O(E log E)?
- In Redundant Connection II, why must you check for a node with in-degree 2 separately from a plain directed cycle?

> **Gate C3.** DSU written from memory, correctly, with both optimisations. You can explain α(n) in one sentence. Kruskal and Prim both implemented once, and you can say which you would choose for a dense graph and why.

---

## Block C4 — Shortest paths · Days 55–57

**Objective.** Pick the right shortest-path algorithm from the edge weights — the exact question an interviewer asks to separate people who memorised Dijkstra from people who understand it.

### Pattern card — shortest paths

| Edge weights | Algorithm | Complexity | Detectable |
|---|---|---|---|
| All 1 (unweighted) | BFS | O(V + E) | — |
| 0 or 1 | 0-1 BFS with a deque | O(V + E) | — |
| Non-negative, arbitrary | Dijkstra with a heap | O((V + E) log V) | — |
| Negative edges, no negative cycles | Bellman-Ford | O(V · E) | negative cycles |
| All pairs, small V | Floyd-Warshall | O(V³) | negative cycles |
| DAG | Topological order + relaxation | O(V + E) | — |

### Learn — checklist

- [ ] **Concept** — Choose the algorithm by edge weights: none → BFS; 0/1 → 0-1 BFS; non-negative → Dijkstra; negative → Bellman-Ford; all pairs → Floyd-Warshall.
- [ ] **Operations** — State the complexities: BFS and 0-1 BFS O(V+E); Dijkstra O((V+E) log V); Bellman-Ford O(VE); Floyd O(V³).
- [ ] **Templates** — Write Dijkstra with a lazy heap (skip stale entries).
- [ ] **Templates** — Write 0-1 BFS (`appendleft` for weight 0, `append` for weight 1).
- [ ] **Templates** — Write Bellman-Ford with a negative-cycle check.
- [ ] **Templates** — Write Floyd-Warshall with `k` outermost.
- [ ] **Templates** — Write path reconstruction with a parent array.
- [ ] **Variants** — Recognise the triggers: "minimum cost/time/effort", "within k stops", "path whose worst edge is smallest", "maximum probability".
- [ ] **Variants** — Use k+1 Bellman-Ford rounds or BFS over `(node, stops)` to bound the number of edges.
- [ ] **Variants** — Use Dijkstra with a modified path cost: maximum edge (minimax) or edge product (probability).
- [ ] **Variants** — Know A* and admissible heuristics (bonus).
- [ ] **Pitfalls** — Explain why Dijkstra fails with negative edges, with a counterexample.
- [ ] **Proof** — State Dijkstra's greedy invariant in one line, and its grid complexity O(mn log mn).

### Concept drill

| Question | Answer |
|---|---|
| Why does Dijkstra need non-negative weights? | A later shorter path could invalidate an already-settled node |
| What does the lazy-heap `continue` do? | Discards outdated entries instead of using decrease-key |
| Bellman-Ford: why `V-1` rounds? | A shortest simple path has at most `V-1` edges |
| 0-1 BFS: why `appendleft`? | Weight-0 edges cost nothing, so they belong at the front |
| Floyd-Warshall: why is `k` outermost? | It allows intermediate vertices in increasing index order |
| When is BFS enough? | All edges have the same weight |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Medium | Network Delay Time / Dijkstra (LC 743) | Min-heap relaxation with dist array | 30 min |
| Medium | Path with Maximum Probability (LC 1514) | Max-heap Dijkstra with probabilities | 30 min |
| Medium | Cheapest Flights Within K Stops / Bellman-Ford (LC 787) | K+1 rounds edge relaxation | 35 min |
| Medium | Path with Minimum Effort (LC 1631) | Min-heap Dijkstra on max-edge weight | 35 min |
| Medium | Swim in Rising Water (LC 778) | Priority queue Dijkstra or binary search | 35 min |
| Hard | Find the City / Floyd-Warshall (LC 1334) | Triple loop all-pairs shortest paths | 35 min |
| Hard | Minimum Cost to Reach Destination in Time (LC 1928) | Dijkstra tracking (time, cost) states | 45 min |
| Hard | Shortest Path with Obstacles Elimination (LC 1293) | 3D state BFS over (r, c, k_remaining) | 45 min |

### What interviewers probe

- Construct a concrete 3-node graph with one negative edge where Dijkstra returns the wrong shortest path.
- In Cheapest Flights Within K Stops, why must you copy the `dist` array each Bellman–Ford round instead of relaxing in place?
- In Path With Minimum Effort, why is Dijkstra still valid when the path metric is `max(edge)` instead of `sum(edge)`?
- When does 0-1 BFS beat Dijkstra, and why does `appendleft` keep the deque sorted by distance?

> **Gate C4.** Dijkstra written from memory with the stale-entry skip, and you can explain in one sentence why it fails on negative edges. You can map any stated problem to one of the six rows in the table within 60 seconds.

---

## Block C5 — Greedy and intervals · Days 58–59

**Objective.** Justify greedy choices with an exchange argument, prove when local optimality guarantees global optimality, and spot the counterexamples that force DP.

### Pattern card — greedy

| Problem | Greedy rule | Why it is safe |
|---|---|---|
| Jump Game II | always extend the farthest reachable | intervals are nested and ordered |
| Gas Station | restart after a deficit | the unique start is the one after the largest cumulative deficit |
| Partition Labels | extend the end to the farthest last-occurrence | characters cannot be split |
| Non-overlapping intervals | earliest end first | exchange argument |
| Task Scheduler | schedule the most frequent first | idle slots are driven by the max frequency |
| Candy | two passes, left then right | local constraints are one-directional |
| Remove Duplicate Letters | monotonic stack + "can I still place it later" | lexicographic minimality |

### Learn — checklist

- [ ] **Concept** — Explain greedy: take the locally best choice and never revisit it; it is correct only with the greedy-choice property and optimal substructure.
- [ ] **Operations** — State the usual cost: sort O(n log n) + one pass O(n). Know when a heap is needed instead of a sort.
- [ ] **Templates** — Write interval scheduling by **end** time (maximum non-overlapping / minimum removals).
- [ ] **Templates** — Write the farthest-reach loop (`current_end`, `farthest`) for jump problems.
- [ ] **Templates** — Write a two-pass greedy (left-to-right, then right-to-left).
- [ ] **Variants** — Recognise the triggers: "maximum non-overlapping", "minimum arrows/rooms", "can you reach / minimum jumps", "circular route", "distribute with neighbour constraints", "partition into labels".
- [ ] **Variants** — Know why sorting by **start** time fails for scheduling, and draw the counterexample.
- [ ] **Pitfalls** — Know when greedy fails and DP is needed (coin change with arbitrary coins).
- [ ] **Proof** — State the exchange argument in one sentence.
- [ ] **Proof** — Use the "greedy stays ahead" argument for interval and jump problems.

### Concept drill

| Question | Answer |
|---|---|
| When does greedy fail? | When a locally optimal choice blocks a better global one (coin change with 3, 4, 5 and target 8) |
| Gas Station: what identifies the start? | The position after the lowest cumulative sum |
| Why sort intervals by end for maximum non-overlap? | Earliest finish leaves maximal room — exchange argument |
| Why is Jump Game II a level-order BFS in disguise? | Each jump defines the next reachable index window `[cur_end + 1 .. farthest]` |
| Why does Fractional Knapsack admit greedy while 0/1 Knapsack does not? | Divisible items let you fill remaining capacity at the highest value/weight ratio with no wasted gap |
| In Candy, why do you take `max(left[i], right[i])` on the second pass? | So increasing a child's candies for the right neighbour never violates the left-neighbour constraint |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Assign Cookies (LC 455) | Two pointers greedy match smallest child | 10 min |
| Medium | N Meetings in One Room (GFG / LC 435 Var) | Sort by finish time, greedy selection | 15 min |
| Medium | Minimum Platforms Required (GFG / LC 253 Var) | Sort arrivals and departures, sweep line | 25 min |
| Medium | Job Sequencing Problem (GFG / LC 1235 Var) | Sort by profit desc, place at latest slot | 25 min |
| Medium | Fractional Knapsack Problem (GFG / Greedy) | Sort by value/weight ratio desc, greedy fill | 20 min |
| Medium | Greedy Minimum Coins (GFG / Greedy) | Greedy largest denomination decrement | 15 min |
| Medium | Jump Game (LC 55) | Running farthest reachable boundary | 15 min |
| Medium | Jump Game II (LC 45) | Interval window boundary BFS jumps | 25 min |
| Medium | Gas Station (LC 134) | Total fuel deficit and greedy reset start · total-sum check plus the restart rule | 25 min |
| Hard | Candy (LC 135) | Two-pass left-to-right and right-to-left | 30 min |
| Medium | Partition Labels (LC 763) | Extend the end to the farthest last occurrence | 20 min |
| Medium | Task Scheduler (LC 621) | Idle slots set by the max frequency | 25 min |
| Medium | Minimum Number of Arrows to Burst Balloons (LC 452) | Sort by end, count non-overlapping groups | 20 min |

### What interviewers probe

- Prove your greedy rule with a one-sentence exchange argument rather than intuition ("it seems best").
- In Gas Station, why does `sum(gas) >= sum(cost)` guarantee a valid starting station exists at all?
- In Task Scheduler, what happens when the number of distinct tasks exceeds `n + 1` (why the answer is `max(len(tasks), frame)`)?
- In Minimum Arrows to Burst Balloons, how do touching endpoints (`[1, 2]` and `[2, 3]`) differ from Non-overlapping Intervals?

> **Gate C5.** You can state an exchange argument for one greedy problem out loud in under 30 seconds. You can name a greedy problem that requires DP instead, and construct the counterexample cold.

---

## Block C6 — Bit manipulation, number theory, and randomisation · Days 60–61

**Objective.** Own the bit tricks, the number-theory basics that appear in online tests, and the two randomised techniques interviewers ask for.

### Pattern card — bit tricks

| Bit trick | Expression |
|---|---|
| Isolate lowest set bit | `x & -x` |
| Clear lowest set bit | `x & (x - 1)` |
| Is power of two | `x > 0 and x & (x - 1) == 0` |
| Count set bits | loop on `x &= x - 1`, or `bin(x).count('1')` |
| Swap two values | `a ^= b; b ^= a; a ^= b` |
| Single number | XOR everything |
| Missing number | XOR of indices and values |

### Pattern card — number theory and randomisation

| Need | Tool | Complexity |
|---|---|---|
| GCD / LCM | Euclid: `gcd(a, b) = gcd(b, a % b)`; `lcm = a // gcd * b` | O(log min(a, b)) |
| All primes ≤ n | Sieve of Eratosthenes | O(n log log n) |
| aᵇ mod m | Binary exponentiation | O(log b) |
| Division under a prime modulus | Modular inverse `a^(m−2) mod m` | O(log m) |
| Uniform sample from a stream of unknown length | Reservoir sampling: keep item `i` with probability `1/i` | O(n), O(1) space |
| Unbiased shuffle | Fisher–Yates | O(n) |

### Learn — checklist

- [ ] **Concept** — Explain binary representation, two's complement, and that Python ints are unbounded.
- [ ] **Operations** — State the costs: bit operations O(1); GCD O(log min(a, b)); sieve O(n log log n); fast power O(log b).
- [ ] **Templates** — Write the bit tricks: test/set/clear/toggle bit k, `x & (x − 1)`, `x & −x`, popcount.
- [ ] **Templates** — Write bitmask enumeration (`for mask in range(1 << n)`), noting O(2ⁿ · n).
- [ ] **Templates** — Write Euclid's GCD and LCM, the sieve of Eratosthenes, and fast modular power.
- [ ] **Templates** — Write reservoir sampling (keep item i with probability 1/i) and the Fisher–Yates shuffle.
- [ ] **Variants** — Recognise the triggers: "appears once / every other twice or thrice", "all subsets, n ≤ 20", "count set bits", "primes up to n", "answer modulo 10⁹+7", "random pick from a stream".
- [ ] **Variants** — Use bit counting mod 3 to solve "one element appears once, others three times".
- [ ] **Variants** — Use a set bit of the total XOR to separate two unique numbers.
- [ ] **Pitfalls** — Avoid unbounded-int loops: mask with `& 0xFFFFFFFF` for 32-bit maths, bracket bit expressions (`(x & 1) == 0`), and keep results non-negative under modulo.
- [ ] **Proof** — Explain why XOR cancels pairs (associative, self-inverse).
- [ ] **Proof** — Explain why reservoir sampling keeps each item with probability 1/n, and why Euclid takes O(log n) steps.

### Concept drill

| Question | Answer |
|---|---|
| Why does `x & (x - 1)` clear the lowest set bit? | Subtracting 1 flips the lowest 1-bit to 0 and all trailing 0-bits to 1, so ANDing clears that bit and everything below |
| How does Single Number III separate the two unique numbers? | Any set bit in the total XOR differs between them and partitions the array into two groups, each with one unique number |
| Why does the Sieve of Eratosthenes start crossing out at `p²`? | Every smaller multiple `k·p` (`k < p`) was already crossed out by a prime factor ≤ `k` |
| Why is `a^(p−2) mod p` the modular inverse when `p` is prime? | By Fermat's little theorem `a^(p−1) ≡ 1 (mod p)`, so `a · a^(p−2) ≡ 1 (mod p)` |
| State the reservoir sampling proof in one line | Item `i` is picked with prob `1/i` and survives each later step `j` with prob `(j−1)/j`, telescoping to `(1/i)·(i/(i+1))·…·((n−1)/n) = 1/n` |
| Why is naive shuffle ("swap `i` with random `[0, n-1]`") biased? | It generates `nⁿ` equally likely outcomes, which is not divisible by `n!` for `n ≥ 3` |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Single Number (LC 136) | XOR cancellation: a ^ a = 0 | 10 min |
| Easy | Number of 1 Bits (LC 191) | Brian Kernighan bit trick: x & (x - 1) | 8 min |
| Easy | Counting Bits (LC 338) | Bit manipulation DP: dp[i] = dp[i >> 1] + (i & 1) | 15 min |
| Medium | Single Number II (LC 137) | Bit-level counting mod 3 | 25 min |
| Medium | Single Number III (LC 260) | Total XOR + lowest set bit partition | 25 min |
| Easy | Missing Number (LC 268) | XOR of indices and values, or a sum formula | 10 min |
| Easy | Reverse Bits (LC 190) | Shift out and shift in 32 times | 15 min |
| Medium | Sum of Two Integers (LC 371) | XOR for sum, AND<<1 for carry, 32-bit mask | 25 min |
| Medium | Count Primes (LC 204) | Sieve of Eratosthenes | 20 min |
| Medium | Minimum Flips to Make a OR b Equal to c (LC 1318) | Check bit by bit | 20 min |
| Medium | Linked List Random Node (LC 382) | Reservoir sampling with k = 1 | 15 min |
| Medium | Random Pick Index (LC 398) | Reservoir over matching indices | 15 min |
| Medium | Shuffle an Array (LC 384) | Fisher–Yates | 15 min |

### What interviewers probe

- Why does Sum of Two Integers (LC 371) loop forever on negative numbers in Python unless you mask with `0xFFFFFFFF`?
- How do you generalise reservoir sampling from `k = 1` to selecting `k` items uniformly from a stream?
- Why is `lcm(a, b)` computed as `(a // gcd(a, b)) * b` instead of `(a * b) // gcd(a, b)` in fixed-width languages?
- What is the complexity of the Sieve of Eratosthenes (`O(n log log n)`) and how can segmented sieve handle ranges up to `10¹²`?

> **Gate C6.** All bit tricks from memory; GCD, sieve and fast power written in under 5 minutes each; reservoir sampling explained with its proof.

---

## Phase C review day · Day 62

| Block | Activity |
|---|---|
| 1 · Blank page | BFS template, DFS three-colour, Kahn's, DSU, Dijkstra, bit tricks, GCD, sieve, fast power, and reservoir sampling. All from memory. |
| 2 · Ledger replay | Every `open` row from C1–C6. |
| 3 · Algorithm-choice drill | 10 problem statements in 10 minutes — name the algorithm, no coding. |
| 4 · Explain out loud | "Why does Dijkstra fail with negative edges?" and "when do you use DSU instead of DFS?" |

**Phase C gate:**

- [ ] ≥ 46 of the ~66 Phase C problems attempted, ≥ 26 at T2 or better.
- [ ] BFS, DFS, Kahn's, DSU, Dijkstra, sieve, and reservoir sampling all written from memory.
- [ ] Checkpoint 3 passed (Day 62).
- [ ] You can name the algorithm for a stated graph problem in under 60 seconds, nine times out of ten.
