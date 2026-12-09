# PHASE D — DYNAMIC PROGRAMMING AND DESIGN

**DSA 100-Day Plan · Days 63–82 · Blocks D1–D7**

> **Phase goal.** Master dynamic programming states and transitions, knapsack variations, 2D grid and string DP, interval/tree/state-machine DP, bitmask and game DP, low-level object-oriented design with concurrency, and timed hard immersion.

---

## Phase dashboard

| Item | Details |
|---|---|
| **Phase** | D — Dynamic programming and design |
| **Days** | 63–82 |
| **Blocks** | D1 DP foundations · D2 knapsack · D3 2D, grid & string DP · D4 intervals, trees & state machines · D5 bitmask, game & combinatorics DP · D6 low-level design · D7 hard immersion |
| **New problems** | 85 |
| **Checkpoint** | Day 82 — 180 minutes, 4 problems (1 medium + 2 DP + 1 design) |
| **Outcome** | Name the DP state in one sentence, write 1D/2D space optimisations cleanly, and complete a full low-level object-oriented design with thread-safety notes under 45 minutes. |

**Prerequisites.** Phase C gate passed. Fluency with recursion, memoisation basics, and graph traversals.

---

## Block D1 — DP Foundations · 1D & Recurrences · Days 63–65

**Objective.** Recognise optimal substructure, define base cases, and optimise recursion with memoisation and bottom-up 1D arrays.

### Pattern card — 1D DP Recurrence Invariant

| Pattern Subtype | State Representation | Transition / Invariant |
|---|---|---|
| Linear Recurrence | dp[i] = best result for prefix nums[0..i] | dp[i] = max(dp[i-1], dp[i-2] + nums[i]) |
| Subsequence Matching | dp[i] = length of LIS ending at index i | dp[i] = 1 + max(dp[j]) for j < i where nums[j] < nums[i] |
| Circular Array | Run two linear passes: [0..n-2] and [1..n-1] | max(pass1, pass2) avoids cycle boundary clash |
| Counting DP | dp[i] = number of ways to reach state i | Sum transitions modulo 10⁹ + 7 |

### Learn — checklist

- [ ] Define the DP state in one clear English sentence before touching code.
- [ ] Identify base cases and boundary offsets explicitly (dp[0], dp[1]).
- [ ] Compress space from O(n) array to O(1) variables whenever only previous 2 states are needed.
- [ ] Top-down → bottom-up conversion: memo keys become table indices, and recursion order becomes loop order.
- [ ] Memoisation in Python: `@functools.lru_cache(None)`, and `sys.setrecursionlimit` for deep recursion.
- [ ] LIS in O(n log n) with `bisect_left` on a "tails" array; know that `tails` is not the LIS itself.
- [ ] Kadane's algorithm is 1D DP: `dp[i] = max(nums[i], dp[i-1] + nums[i])`.
- [ ] Counting DP versus optimisation DP: sum over transitions versus min/max; take results modulo `10^9+7`.

### Concept drill

| Question | Answer |
|---|---|
| What are the three essential components of every dynamic programming problem? | 1. State definition (what dp[i] represents), 2. Recurrence relation / state transition, 3. Base cases and initialization. |
| How do you identify if a problem exhibits optimal substructure? | An optimal solution to the overall problem contains within it optimal solutions to subproblems without cyclic dependencies. |
| When can a 1D DP array be space-optimized to O(1) variables? | When computing dp[i] requires only the immediate previous k states (e.g. dp[i-1] and dp[i-2] in Fibonacci/House Robber). |
| Memoisation versus tabulation: when do you prefer each? | Memo when few states are reachable or the order is awkward; tables when every state is needed and recursion depth is a risk |
| Why is greedy wrong for House Robber? | Taking the largest house can block two others whose sum is bigger |
| What does `tails[k]` hold in the O(n log n) LIS? | The smallest possible tail of an increasing subsequence of length k+1 |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Climbing Stairs (LC 70) | dp[i] = dp[i-1] + dp[i-2], Fibonacci transition | 10 min |
| Medium | House Robber (LC 198) | dp[i] = max(dp[i-1], dp[i-2] + nums[i]) | 15 min |
| Medium | Decode Ways (LC 91) | Single digit and two-digit valid code transitions | 20 min |
| Medium | Longest Increasing Subsequence (LC 300) | Patience sorting binary search or O(n²) DP | 25 min |
| Medium | Maximum Sum Increasing Subsequence (GFG / LC 300 Var) | LIS variation accumulating max sum instead of length | 20 min |
| Medium | House Robber II (LC 213) | Break circle into two subproblems: nums[0..n-2] and nums[1..n-1] | 20 min |
| Medium | Maximum Length of Repeated Subarray (LC 718) | Suffix match matching dp[i][j] = dp[i-1][j-1] + 1 | 25 min |
| Medium | Integer Break (LC 343) | dp[i] = max(j * (i - j), j * dp[i - j]) | 20 min |
| Easy | Min Cost Climbing Stairs (LC 746) | dp[i] = cost[i] + min(dp[i-1], dp[i-2]) | 10 min |
| Medium | Delete and Earn (LC 740) | Bucket values, then House Robber on the buckets | 25 min |
| Medium | Number of Longest Increasing Subsequence (LC 673) | Track length and count per index | 30 min |
| Medium | Longest String Chain (LC 1048) | Sort by length, dp over predecessors via hash map | 30 min |

### What interviewers probe

- How would you reconstruct the actual subsequence (not just its length) in LIS without increasing asymptotic complexity?
- What happens to your `@lru_cache` solution if `n = 10^5` in Python?
- Can you compress space from O(n) to O(1) here, and what information do you lose if you do?
- Why does `tails` in patience sorting stay strictly sorted even though replacing an element violates sequence order?

> **Gate D1.** Solve House Robber II and Longest Increasing Subsequence within target timeboxes. State the 1D invariant out loud before coding.

---

## Block D2 — Knapsack & Unbounded Variations · Days 66–68

**Objective.** Own 0/1 knapsack, unbounded knapsack, subset sum, coin change, and space compression to 1D.

### Pattern card — Knapsack Loop Invariant

| Variation | Inner Loop Direction | Item Frequency |
|---|---|---|
| 0/1 Knapsack | Backward: for w from W down to weight[i] | Each item used at most once |
| Unbounded Knapsack | Forward: for w from weight[i] up to W | Items can be reused infinitely |
| Permutations (Order matters) | Target outer loop, items inner loop | Counts distinct sequence orders |

### Learn — checklist

- [ ] Distinguish 0/1 knapsack (backwards loop) from unbounded knapsack (forwards loop).
- [ ] Transform Target Sum into a positive subset sum target: P = (sum + S) / 2.
- [ ] Space-optimize 2D knapsack matrix dp[n][W] into a 1D rolling array dp[W].
- [ ] Loop order decides counting: coins outer gives combinations (Coin Change II); amount outer gives permutations (Combination Sum IV).
- [ ] Unreachable states: initialise with infinity and check before returning; return -1 if still infinite.
- [ ] Recognising disguised knapsack: "split into two groups", "reach exactly target", "pick items under a budget".
- [ ] Multi-dimensional capacity (Ones and Zeroes): a 2D capacity array, still looped backwards.
- [ ] Complexity is pseudo-polynomial, O(n·W); say why it is not polynomial in input size.

### Concept drill

| Question | Answer |
|---|---|
| Why must 0/1 knapsack iterate backwards when space-optimized to a 1D array? | Iterating backwards ensures each item is used at most once; forward iteration would reuse the item multiple times (which is unbounded knapsack). |
| In Coin Change II vs Combination Sum IV, what decides whether order matters? | Items outer loop counts combinations (order does not matter); Target outer loop counts permutations (order matters). |
| How do you handle negative target sums in knapsack? | Mathematically transform into finding positive subset sum P = (sum + target) / 2, or apply index offset. |
| Why iterate capacity backwards in 0/1 knapsack with a 1D array? | So each item is used at most once; forward order would reuse it |
| Why is O(n·W) called pseudo-polynomial? | W is a number, not a length; its bit-size is log W |
| What reduces Target Sum to subset sum? | P − N = target and P + N = total, so P = (total + target) / 2 |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Medium | 0/1 Knapsack Problem (GFG / Standard) | Item iteration with capacity iterating backwards to prevent reuse | 20 min |
| Medium | Partition Equal Subset Sum (LC 416) | Target = sum(nums) / 2, 0/1 knapsack backward loop | 20 min |
| Medium | Target Sum (LC 494) | Subset sum transformation: P = (sum + S) / 2 | 25 min |
| Medium | Coin Change (LC 322) | Unbounded knapsack min coins: dp[a] = min(dp[a], dp[a - c] + 1) | 20 min |
| Medium | Coin Change II (LC 518) | Unbounded knapsack total ways: coins outer loop | 20 min |
| Medium | Rod Cutting Problem (GFG / LC 322 Var) | Unbounded knapsack max value cut: dp[j] = max(dp[j], price[i] + dp[j - i]) | 20 min |
| Medium | Ones and Zeroes (LC 474) | 2D capacity 0/1 knapsack: dp[m][n] iterating backwards | 30 min |
| Medium | Last Stone Weight II (LC 1049) | Minimize difference between two partitions, target = sum // 2 | 25 min |
| Medium | Combination Sum IV (LC 377) | Target outer loop counts all ordered permutations | 20 min |
| Medium | Perfect Squares (LC 279) | Unbounded knapsack over square numbers | 25 min |
| Medium | Minimum Cost For Tickets (LC 983) | dp over days with 1/7/30-day windows | 30 min |
| Hard | Profitable Schemes (LC 879) | 0/1 knapsack over (members, capped profit) | 45 min |

### What interviewers probe

- What breaks in Target Sum if `nums` contains zeros, or if `sum + target` is odd or negative?
- If the target capacity `W` is `10^9` and `n ≤ 40`, why does standard knapsack fail and what replaces it (meet in the middle)?
- Why can Coin Change NOT be solved greedily by always taking the largest coin? Give a concrete counterexample.
- In Profitable Schemes, why is it safe to clamp profit at `minProfit`?

> **Gate D2.** Clear Partition Equal Subset Sum and Coin Change II without consulting editorials. Prove why loop direction prevents item duplication.

---

## Block D3 — 2D, Grid & String DP · Days 69–71

**Objective.** Master grid paths, minimum path sum, edit distance, longest common subsequence, palindromic subsequences, and string matrix DP.

### Pattern card — Grid & String Matrix DP

| Problem Type | State Representation | Transition |
|---|---|---|
| Grid Path | dp[r][c] = paths / min cost to cell (r, c) | dp[r][c] = min(dp[r-1][c], dp[r][c-1]) + grid[r][c] |
| String Matching | dp[i][j] = match result for s1[0..i] & s2[0..j] | Match: dp[i-1][j-1]+1; Mismatch: max(top, left) |
| Reverse Grid | dp[r][c] = minimum health needed at (r, c) | Compute backwards from bottom-right to top-left |
| Palindrome Substring / Subsequence | dp[i][j] = result on s[i..j] | Fill by increasing length; compare s[i] with s[j] |

### Learn — checklist

- [ ] Handle 0-indexed string matrix offsets with dummy 0-th row and column.
- [ ] Recognize when grid constraints require reverse DP (bottom-right to top-left).
- [ ] Space-optimize 2D string DP from O(M×N) to O(N) using two rows or one rolling row.
- [ ] Palindrome DP: `is_pal[i][j] = s[i]==s[j] and is_pal[i+1][j-1]`; fill by increasing length.
- [ ] Longest palindromic subsequence equals LCS of `s` and `reversed(s)`; know both derivations.
- [ ] Reconstructing the answer (the actual LCS or edit script) by walking the table backwards.
- [ ] Distinct subsequences: counting DP with an "include or skip" transition.
- [ ] Grids with obstacles: zero out blocked cells and still handle the first row and column.

### Concept drill

| Question | Answer |
|---|---|
| When does a 2D grid DP need to be computed backwards (bottom-right to top-left)? | When future decisions impose constraints on current minimum resources (like remaining health in Dungeon Game). |
| How do you compress an (M × N) 2D DP matrix to O(N) space? | If dp[i][j] depends only on row i-1 and current row i, maintain one 1D row array and store diagonal in a temporary variable. |
| What is the state transition for Edit Distance when characters differ? | dp[i][j] = 1 + min(dp[i-1][j] (delete), dp[i][j-1] (insert), dp[i-1][j-1] (replace)). |
| What are the three edit-distance transitions? | Insert dp[i][j-1], delete dp[i-1][j], replace dp[i-1][j-1], each + 1 |
| Why add an extra row and column of zeros? | Empty-prefix base cases without index checks |
| How do you print the LCS, not just its length? | Walk back from dp[m][n], following the move that produced each cell |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Medium | Unique Paths (LC 62) | dp[r][c] = dp[r-1][c] + dp[r][c-1], rolling 1D array | 15 min |
| Medium | Minimum Path Sum (LC 64) | dp[r][c] = min(dp[r-1][c], dp[r][c-1]) + grid[r][c] | 20 min |
| Medium | Longest Common Subsequence (LC 1143) | Match: dp[i-1][j-1]+1; Mismatch: max(dp[i-1][j], dp[i][j-1]) | 25 min |
| Hard | Edit Distance (LC 72) | Insert, Delete, Replace operations on 2D table | 35 min |
| Medium | Maximal Square (LC 221) | dp[r][c] = min(left, top, diag) + 1 when cell is '1' | 25 min |
| Medium | Word Break (LC 139) | 1D boolean matching with dictionary word lookup | 25 min |
| Hard | Dungeon Game (LC 174) | Bottom-right to top-left reverse DP for minimum initial health | 35 min |
| Medium | Interleaving String (LC 97) | 2D matching of s1[i-1] and s2[j-1] against s3[i+j-1] | 30 min |
| Medium | Unique Paths II (LC 63) | Obstacles reset the cell to 0 | 15 min |
| Medium | Triangle (LC 120) | Bottom-up, row by row, O(n) space | 20 min |
| Medium | Longest Palindromic Subsequence (LC 516) | dp[i][j] over the substring, or LCS with the reverse | 25 min |
| Hard | Distinct Subsequences (LC 115) | dp[i][j] = dp[i-1][j] + (match ? dp[i-1][j-1] : 0) | 35 min |
| Hard | Cherry Pickup II (LC 1463) | 3D state (row, col1, col2) | 45 min |

### What interviewers probe

- If you compress Edit Distance to O(min(m, n)) space, can you still reconstruct the sequence of edit operations (Hirschberg's idea)?
- In Cherry Pickup II, why do both robots share the same `row` index instead of tracking `(r1, c1, r2, c2)`?
- Why does top-down forward DP fail on Dungeon Game without tracking two variables per state?
- In Word Break, what is the exact time complexity when `s` has length `n`, dictionary has `m` words of max length `L`?

> **Gate D3.** Implement Edit Distance and Dungeon Game under timer. Explain cell transitions and base case initializations out loud.

---

## Block D4 — Advanced DP · Intervals, Trees & State Machines · Days 72–74

**Objective.** Solve interval DP (burst balloons, MCM), tree DP (house robber III, cameras), and finite state machines (the complete stock series).

### Pattern card — Interval, Tree & State Machine Subproblems

| Technique | State Representation | Key Invariant |
|---|---|---|
| Interval DP | dp[i][j] = optimal answer on subarray nums[i..j] | Iterate by length len=1..n; split at k popped last |
| Tree DP | Postorder DFS returns tuple of states | Parent combines child tuples in O(1) per node |
| State Machine | Finite states (Hold, Sold, Cooldown) | Transitions model legal stock transaction flow |

### Learn — checklist

- [ ] Order interval DP loops by increasing interval length to guarantee subproblems are solved.
- [ ] Use postorder traversal on trees so children return answers before parent processes.
- [ ] State machine DP: identify valid state transitions and handle cooldown days cleanly.
- [ ] Stock problems as a state machine: hold / not-hold (plus cooldown or transactions-left); one transition table covers all six variants.
- [ ] Tree DP returns a tuple from each child (e.g. rob / not-rob) and combines at the parent in post-order.
- [ ] Interval DP template: `for length in 2..n`, `for i`, `j = i+length-1`, `for k in (i, j)`: split.
- [ ] "Last operation" thinking (Burst Balloons): choose which element goes last in the interval, not first.
- [ ] Sort-then-LIS problems (Russian Doll): sort by one key ascending and the other descending, then LIS.

### Concept drill

| Question | Answer |
|---|---|
| In Interval DP (like Burst Balloons), why do we define k as the LAST item popped rather than first? | Because popping k last means subproblems [i, k] and [k, j] remain independent and bounded by i and j. |
| How does Tree DP pass information to avoid redundant recomputations? | Postorder DFS: child returns tuple of states (e.g. with/without root) to parent, solving in O(N) time. |
| In Russian Doll Envelopes, why must height be sorted in descending order when widths are equal? | Descending height prevents two envelopes with the same width from being included in the same strictly increasing subsequence. |
| Why loop interval DP by length? | Every shorter sub-interval is already solved when you need it |
| What states does Stock with Cooldown need? | Hold, sold (cooldown) and rest |
| Why does tree DP use post-order? | A node's answer depends on its children's answers |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Hard | Matrix Chain Multiplication (MCM) (GFG / Partition DP) | Partition cut k from i to j: min(dp[i][k] + dp[k+1][j] + cost) | 35 min |
| Hard | Burst Balloons (LC 312) | Interval DP: consider balloon k popped LAST in range [i, j] | 35 min |
| Hard | Palindrome Partitioning II (LC 132) | MCM cut variation for minimum cuts to partition palindrome | 30 min |
| Hard | Minimum Cost to Cut a Stick (LC 1547) | Interval DP on sorted cuts array with boundary sticks | 35 min |
| Hard | Maximum Profit in Job Scheduling (LC 1235) | Sort by end time + DP with binary search for non-overlapping job | 35 min |
| Medium | House Robber III (LC 337) | Tree postorder DFS returning (rob_current, not_rob_current) | 25 min |
| Medium | Best Time to Buy and Sell Stock with Cooldown (LC 309) | 3-state machine: Hold, Sold (cooldown), Rest | 25 min |
| Hard | Russian Doll Envelopes (LC 354) | Sort by width asc, height desc; run LIS on heights | 35 min |
| Medium | Best Time to Buy and Sell Stock with Transaction Fee (LC 714) | Two states: cash and hold | 20 min |
| Hard | Best Time to Buy and Sell Stock III (LC 123) | Four running states: buy1, sell1, buy2, sell2 | 35 min |
| Hard | Best Time to Buy and Sell Stock IV (LC 188) | dp over k transactions × hold state | 40 min |
| Medium | Largest Divisible Subset (LC 368) | Sort, LIS-style dp with parent pointers | 30 min |
| Hard | Binary Tree Cameras (LC 968) | Three states per node: covered, has camera, needs cover | 40 min |
| Medium | Minimum Score Triangulation of Polygon (LC 1039) | Interval DP over vertices | 35 min |

### What interviewers probe

- In Stock IV, what shortcut triggers when `k >= len(prices) // 2` and why does it drop space from O(k) to O(1)?
- In Binary Tree Cameras, why is a greedy bottom-up strategy equivalent to the 3-state tree DP?
- Why is Burst Balloons O(n³) even though each balloon is popped once?
- In Job Scheduling (LC 1235), why does sorting by end time + binary search beat sorting by start time without suffix DP?

> **Gate D4.** Clear Burst Balloons and House Robber III. Explain why interval ordering guarantees subproblem availability.

---

## Block D5 — Bitmask, Game & Combinatorics DP · Days 75–76

**Objective.** Bitmask DP for TSP/assignment problems under n ≤ 20, two-player score-difference game DP, and combinatorics under a prime modulus.

### Pattern card — Bitmask State Encoding

| Operation | Bitwise Expression | Complexity |
|---|---|---|
| Check i-th bit | `(mask >> i) & 1 == 1` | O(1) |
| Set i-th bit | `mask \| (1 << i)` | O(1) |
| Submask Iteration | `sub = (sub - 1) & mask` | O(3^n) total over all masks |

### Learn — checklist

- [ ] Recognize when n ≤ 20 indicates an exponential bitmask DP representation.
- [ ] Master binary exponentiation in O(log n) for fast power computation.
- [ ] Use memoized minimax recursion with bitmask visited states for game theory problems.
- [ ] TSP-style bitmask DP: `dp[mask][last]`, O(n²·2ⁿ); feasible up to n ≈ 16–20.
- [ ] Enumerating submasks: `sub = (sub - 1) & mask`; total cost over all masks is O(3ⁿ).
- [ ] Game DP with "score difference": `dp = max` over moves of `(gain − opponent's best difference)`.
- [ ] `nCr mod p`: precompute factorials and inverse factorials (Fermat's little theorem, `p` prime).
- [ ] Recognising combinatorics shortcuts: Unique Paths is `C(m+n−2, m−1)`.

### Concept drill

| Question | Answer |
|---|---|
| What is the complexity signature of Bitmask DP? | O(2^n · n) time and O(2^n) space, viable strictly when n ≤ 20. |
| How do you check if the k-th item is set in mask, and how do you set it? | Check: `(mask & (1 << k)) != 0`; Set: `mask \| (1 << k)`; Toggle: `mask ^ (1 << k)`. |
| How does fast binary exponentiation compute x^n in O(log n)? | If n is even: x^n = (x^2)^(n/2); if n is odd: x^n = x · x^(n-1). |
| Which constraint signals bitmask DP? | n ≤ 20 and a "subset of items used" state |
| Why does "score difference" simplify two-player games? | One value encodes both players' best play; your total follows from the sum |
| How do you compute a modular inverse when p is prime? | a^(p−2) mod p with fast power |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Medium | Pow(x, n) (LC 50) | Binary exponentiation in O(log n), handle negative n | 15 min |
| Medium | Super Pow (LC 372) | Modular exponentiation with array of digits: a^b % 1337 | 25 min |
| Medium | Can I Win (LC 464) | Minimax with bitmask state representing chosen integers | 30 min |
| Medium | Beautiful Arrangement (LC 526) | Bitmask DP / memoized backtracking on valid index divisibility | 25 min |
| Hard | Egg Dropping Problem (LC 887) | Binary search or DP with k eggs and n floors: 1 + max(break, survive) | 35 min |
| Hard | Find the Shortest Superstring (LC 943) | TSP with overlap graph: dp[mask][last] bitmask DP | 40 min |
| Hard | Smallest Sufficient Team (LC 1125) | Bitmask DP covering all required skills with minimum people | 40 min |
| Medium | Minimum Number of Work Sessions to Finish the Tasks (LC 1986) | Bitmask DP storing (sessions, current session time) | 35 min |
| Medium | Predict the Winner (LC 486) | Interval game DP on score difference | 25 min |
| Medium | Stone Game (LC 877) | Same difference DP; then the parity insight | 20 min |
| Hard | Number of Ways to Wear Different Hats to Each Other (LC 1434) | Iterate hats, bitmask over people | 45 min |

### What interviewers probe

- In Wear Different Hats (LC 1434), why do you bitmask over the 10 people rather than the 40 hats?
- Why is iterating over all submasks of all masks O(3ⁿ) rather than O(4ⁿ)?
- In Egg Dropping (LC 887), how does flipping the state to "max floors checkable with `k` eggs and `m` moves" reduce time to O(k log n)?
- When does Stone Game's O(1) parity shortcut break (odd number of piles or unequal sum rules)?

> **Gate D5.** Solve Can I Win and Pow(x, n). Explain why bitmask state compression works within memory limits.

---

## Block D6 — Low-Level Design (LLD) & Object Design · Days 77–79

**Objective.** Translate complex problem specs into modular OOP class hierarchies. Apply classic design patterns (Composite, Trie, Strategy, Observer, Factory, State), define clean interfaces, and manage concurrency invariants without duplicating Phase E systems.

### Pattern card — Object-Oriented Design Framework

| System / Problem | Core Pattern & Architecture | Concurrency & Key Invariant |
|---|---|---|
| In-Memory File System | Composite Pattern + Trie path traversal | Delimiter `/` tokenization; sentinel root node |
| Tic-Tac-Toe / Board Game | Row, Column, Diagonal count arrays | O(1) win checking per move; player ID state tracking |
| Search Autocomplete | Trie + Top-3 frequency min-heap | Prefix caching; atomic update on sentence completion |
| Twitter / Microblogging | User graph + merge-k sorted heap | Decouple tweet storage from user follower relationships |
| Underground Railway | Check-in hash map + route table | Thread-safe concurrent tap-in and tap-out tracking |
| Snake Game Simulation | Deque coordinates + boundary set | O(1) collision detection and head movement |

### Learn — checklist

- [ ] Apply the 7-step OOD blueprint: Requirements → Entities → Interfaces → Relationships → Patterns → Concurrency → Tests.
- [ ] Favor Composition over Inheritance to keep classes loosely coupled and testable.
- [ ] Use Sentinel dummy nodes to eliminate boundary null checks in tree and list hierarchies.
- [ ] State thread safety considerations (granular locks vs global lock) for all in-memory stores.
- [ ] SOLID, one sentence each, with one violation example per principle.
- [ ] Four patterns that cover most LLD rounds: Strategy, Observer, Factory, State; plus why Singleton is usually a smell.
- [ ] Draw the class diagram (entities, relationships, key methods) before writing any code.
- [ ] Thread safety basics: lock granularity, a thread-safe bounded queue, and why check-then-act is a race.
- [ ] Extensibility question: "how would you add X?" should need a new class, not edits to five.

### Concept drill

| Question | Answer |
|---|---|
| What is the 7-step blueprint for answering any Low-Level Design (LLD) question in 35 minutes? | 1. Clarify Requirements (3-5 functional + non-functional) → 2. Extract Core Entities (nouns) → 3. Design Method Interfaces & Signatures → 4. Define Class Relationships (Composition over inheritance) → 5. Select Design Patterns → 6. Address Concurrency & Locks → 7. Walkthrough test scenario. |
| Why is Composition preferred over Inheritance in OOP design interviews? | Composition avoids deep, brittle class hierarchies, allows dynamic behavior swapping at runtime (e.g. Strategy Pattern), and adheres to the Open-Closed Principle. |
| How do you guarantee thread safety in an in-memory storage or counter system? | Use granular locking (e.g., per-user bucket mutex or ReadWriteLock) rather than a single global lock to prevent read starvation while guaranteeing atomic write operations. |
| What is the Sentinel Node pattern and why is it essential in design problems? | Dummy head and tail nodes eliminate null pointer edge checks when inserting or removing items from doubly-linked lists or file hierarchies. |
| Strategy versus State pattern? | Strategy swaps an algorithm chosen by the caller; State swaps behaviour as the object's own state changes |
| Why is check-then-act a race condition? | Another thread can change the state between the check and the action |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Medium | Design Tic-Tac-Toe (LC 348) | O(1) move verification via row/col/diag counters | 20 min |
| Hard | Design In-Memory File System (LC 588) | Trie / Composite directory hierarchy with path parsing | 35 min |
| Medium | Design Twitter (LC 355) | Follower graph + merge-k sorted tweet feeds with heap | 30 min |
| Hard | Design Search Autocomplete System (LC 642) | Trie + historical query frequency ranking | 35 min |
| Medium | Design Underground System (LC 1396) | Check-in/out tracking + route average compute | 25 min |
| Medium | Design Snake Game (LC 353) | Deque coordinate simulation + 2D boundary collision checks | 25 min |
| Medium | Design Browser History (LC 1472) | Doubly-linked list or two-stack URL history traversal | 20 min |
| Medium | Design Food Rating System (LC 2353) | Hash map + SortedSet / Heap for top cuisine ratings | 30 min |
| Easy | Design Parking System (LC 1603) | Counters per car type | 10 min |
| Medium | Design Hit Counter (LC 362) | Queue of timestamps or circular buckets | 20 min |
| Medium | Design Leaderboard (LC 1244) | Hash map plus sorted structure or heap for top-K | 25 min |
| Easy | Print in Order (LC 1114) | Events/locks to enforce ordering | 15 min |
| Medium | Design Bounded Blocking Queue (LC 1188) | Condition variables: wait when full or empty | 30 min |

### What interviewers probe

- In Bounded Blocking Queue (LC 1188), why must you use `while` instead of `if` around `condition.wait()` (spurious wakeups and stolen slots)?
- In Design Hit Counter (LC 362), what breaks if 10,000 hits arrive in the same second, and how do circular buckets fix memory?
- How would you add a new pricing rule or vehicle size to your Parking System without modifying existing classes?
- Why is a global lock on `Design Twitter` a bottleneck, and where do you place finer locks without risking deadlock?

> **Gate D6.** Implement Design In-Memory File System (LC 588) and Design Tic-Tac-Toe (LC 348) from scratch in under 35 minutes with zero syntax errors. Explain class diagram and concurrency considerations out loud.

---

## Block D7 — Hard Immersion & Speed Sets · Days 80–81

**Objective.** Timed practice on high-frequency hard interview problems with rigorous self-narration, sub-pattern decomposition, and recovery mechanisms.

### Pattern card — Hard Immersion Invariants

| Technique | Problem Shape | Core Invariant |
|---|---|---|
| 3D Grid Flood Fill | Trapping Rain Water II | Min-heap priority queue maintains water level from boundary inward |
| Inversion / Rank Counting | Count of Smaller Numbers After Self | Merge sort counting or Fenwick tree over rank-compressed values |
| String Wildcards | Regular Expression / Wildcards | 2D DP with Kleene star `*` zero-or-more branch matching |

### Learn — checklist

- [ ] State brute force in the first 2 minutes before attempting complex multi-data-structure solutions.
- [ ] Maintain continuous narration while writing complex multi-pointer / heap loops.
- [ ] Execute the 9-step interview script under realistic 45-minute countdown constraints.
- [ ] Triage a hard problem: split it into known sub-patterns before coding (e.g. "binary search on answer + BFS check").
- [ ] Partial credit: when stuck at 30 minutes, code the brute force cleanly and state the optimisation you would make.

### Concept drill

| Question | Answer |
|---|---|
| What is the fundamental difference between 1D Trapping Rain Water and 2D/3D Trapping Rain Water II? | 1D uses two pointers from left/right; 2D grid uses a Min-Heap priority queue starting from all border cells, expanding inward to maintain the water level envelope. |
| How does Regular Expression Matching (LC 10) handle the '*' wildcard? | '*' matches zero occurrences (dp[i][j-2]) OR one/more occurrences if preceding char matches (dp[i-1][j]). |
| What is the recovery protocol when you realize mid-code that your hard problem invariant is broken? | Stop typing immediately, state the failure mode out loud to the interviewer, explain why the invariant failed, and propose the corrected state. |
| What do you say when you can't find the optimal solution? | State the brute force, its complexity, the bottleneck, and the idea you'd try next |
| How do you spot a hard problem that is two patterns combined? | Name each sub-question the solution must answer, then map each to a pattern |
| When should you abandon an approach mid-interview? | When you can't state its complexity or invariant after 5 minutes |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Hard | Trapping Rain Water II (LC 407) | 3D priority queue min-heap flood-fill from boundary inward | 40 min |
| Hard | Count of Smaller Numbers After Self (LC 315) | Merge sort counting, or a Fenwick tree over ranks | 45 min |
| Hard | Minimum Window Subsequence (LC 727) | Two pointers + reverse validation for contiguous substring | 35 min |
| Hard | Regular Expression Matching (LC 10) | 2D DP handling '.' and '*' Kleene star transitions | 40 min |
| Hard | Wildcard Matching (LC 44) | 2D DP / greedy two-pointer matching with '?' and '*' | 35 min |
| Hard | Longest Valid Parentheses (LC 32) | Stack of indices, or DP on the last character | 40 min |
| Hard | Shortest Subarray with Sum at Least K (LC 862) | Prefix sums plus a monotonic deque | 45 min |
| Hard | Minimum Number of Refueling Stops (LC 871) | Max-heap of passed stations, greedy | 40 min |
| Hard | Maximal Rectangle (LC 85) | Row-by-row histogram heights + monotonic stack | 40 min |
| Hard | Longest Increasing Path in a Matrix (LC 329) | DFS with memoisation on DAG of strictly increasing cells | 35 min |

### What interviewers probe

- In Shortest Subarray with Sum at Least K (LC 862), why does a normal sliding window fail and why are both ends of the monotonic deque popped?
- In Count of Smaller Numbers After Self (LC 315), compare merge-sort counting against a Fenwick tree with coordinate compression.
- In Longest Increasing Path in a Matrix (LC 329), why don't you need a `visited` set during DFS?
- If you hit minute 30 with two competing hypotheses, how do you demonstrate strong engineering signal before time runs out?

> **Gate D7.** Pass Checkpoint 4 (Day 82): 180 minutes, 4 problems (1 medium + 2 DP + 1 LLD Design). Verify all solutions pass all edge cases.

---

## Phase D review day · Day 82

No new material. Four hours, structured:

| Block | Activity |
|---|---|
| 1 · Blank page | Write from memory: 0/1 vs unbounded knapsack, Edit Distance, O(n log n) LIS, interval DP skeleton, bitmask DP state, and a thread-safe bounded queue. |
| 2 · Ledger replay | Every `open` row from D1–D7. Re-solve without looking. |
| 3 · Checkpoint 4 | 180 minutes, 4 problems (1 medium + 2 DP + 1 design). Closed-book timed assessment. |
| 4 · Explain out loud | State the DP state sentence, recurrence, base cases, and loop order for three unseen DP problems before writing code. |

**Phase D gate — all must be true before Phase E:**

- [ ] Templates from memory: 0/1 knapsack backwards loop, unbounded knapsack, Edit Distance, O(n log n) LIS, interval DP skeleton.
- [ ] ≥ 60 of the ~85 Phase D problems attempted, ≥ 34 at T2 or better.
- [ ] Two LLD designs written cleanly from scratch with class diagrams and concurrency notes.
- [ ] Checkpoint 4 passed (Day 82).
