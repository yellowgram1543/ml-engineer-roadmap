# PHASE A — FOUNDATIONS AND LINEAR STRUCTURES

**DSA 100-Day Plan · Days 1–24 · Blocks A1–A8**

> **Phase goal.** Build the floor everything else stands on: a Python subset you can write at interview speed, and the four linear patterns that cover roughly 40% of all screening questions — hashing, two pointers, sliding window, and binary search. By Day 24 you can look at a string or array problem and name the pattern before you finish reading it.

---

## Phase dashboard

| Item | Details |
|---|---|
| **Phase** | A — Foundations and linear structures |
| **Days** | 1–24 |
| **Blocks** | A1 Python floor · A2 arrays and strings · A3 hashing · A4 sliding window · A5 prefix sums · A6 binary search · A7 sorting and intervals · A8 string algorithms |
| **New problems** | 83 |
| **Checkpoint** | Day 24 — 90 minutes, 3 problems |
| **Outcome** | Recognise and execute the four linear patterns; write the binary-search template and the window template from memory, correctly, first time. |

**Prerequisites.** None. If you have written any Python before, A1 collapses to a two-hour skim — but do not skip the gotchas table.

---

## Block A1 — The Python floor · Days 1–2

**Objective.** Restrict yourself to a deliberate subset of Python and know its costs. Interview code fails on syntax and on complexity assumptions, not on ideas.

### Learn — checklist

- [ ] **Concept** — Explain that a Python `list` is a dynamic array of references with over-allocation, and why `append` is amortised O(1).
- [ ] **Concept** — Explain that `dict` and `set` are hash tables, and why keys must be hashable (immutable).
- [ ] **Operations** — State from memory the cost of: `list.append`/`pop()` O(1), `insert(0, x)`/`pop(0)` O(n), `x in list` O(n), `x in set/dict` O(1) average, slicing O(k), `sort` O(n log n).
- [ ] **Operations** — Choose the container from the need: membership → `set`; counts → `Counter`; grouping → `defaultdict(list)`; queue → `deque`; repeated minimum → `heapq`; ordered search → sorted list + `bisect`.
- [ ] **Templates** — Write from memory: `Counter`, `defaultdict`, `deque` as a queue, `heapq` push/pop/`heapify` (O(n)), and a max-heap by negation.
- [ ] **Templates** — Write from memory: `bisect_left`/`bisect_right`, and the identity `right − left = count of x`.
- [ ] **Templates** — Write string building with a list plus `''.join`; sort with `key=` and multi-key tuples (Python's sort is stable).
- [ ] **Variants** — Recognise when a problem needs a sentinel (`math.inf`, `-math.inf`) and when it needs deep recursion (raise the limit or go iterative).
- [ ] **Pitfalls** — Avoid the negative `//` and `%` trap: `-7 // 2 == -4`, `-7 % 2 == 1`.
- [ ] **Pitfalls** — Avoid `s += c` in a loop: it is O(n²).
- [ ] **Pitfalls** — Avoid mutable default arguments (`def f(x, acc=[])`).
- [ ] **Pitfalls** — Avoid aliasing: `b = a` shares the list, `a[:]` copies one level, `[[0]*n]*m` aliases every row, nested data needs `deepcopy`.
- [ ] **Pitfalls** — Avoid heap tie crashes: when tuple priorities tie, Python compares the next element, so add a counter.
- [ ] **Proof** — Explain amortised O(1) `append` with the doubling argument in 30 seconds.
- [ ] **Proof** — Explain why hash lookup is average O(1) but worst-case O(n).

### Concept drill

| Question | Answer |
|---|---|
| Why is `deque` used for BFS instead of a list? | `list.pop(0)` is O(n); `deque.popleft()` is O(1) |
| Why is `''.join(list)` faster than repeated `+`? | Strings are immutable; `+` copies the whole string each time |
| What does `heapq.heappush(h, (dist, node))` give you? | A min-heap ordered by distance, ties broken by node |
| What breaks if `node` is a dict? | Tuples compare element-wise and dicts are not orderable — store an index instead |
| Is `x in set` guaranteed O(1)? | Average yes; worst case O(n) with adversarial hashing |
| What does `sorted(d.items(), key=lambda kv: -kv[1])` do? | Sorts by value descending; `-` works on numbers only |

### Practice tasks

Write each of these from a blank file, no reference, timed at 10 minutes each:

1. `freq(seq) -> dict` using a plain loop (not `Counter`).
2. `top_k(seq, k)` using `heapq.nlargest` and then by hand with a size-k min-heap.
3. `group_by_key(records, key_fn)` using `defaultdict(list)`.
4. `dedupe_ordered(seq)` preserving first-seen order in O(n).
5. `merge_sorted(a, b)` two-pointer, O(n+m), no `sorted()`.
6. `binary_search_first(a, x)` with the half-open template.
7. `is_permutation(s, t)` using `Counter` and then without it.
8. `chunk(seq, n)` as a generator.
9. `flatten(nested)` iterative, handling arbitrary depth.
10. `rotate_left(a, k)` in place, O(1) extra space.

> **Gate A1.** Ten utilities written from memory in under 90 minutes total. You can state the complexity of the ten operations in the first checklist item without looking. You have personally triggered the negative-modulo bug and the mutable-default bug.

---

## Block A2 — Arrays and strings · Days 3–5

**Objective.** Own in-place manipulation and the opposite-ends two-pointer pattern. This is the highest-frequency block in screening rounds.

### Pattern card — opposite-ends two pointers

| Trigger | Invariant | Typical win |
|---|---|---|
| "sorted array" + "find a pair/triple" | Move the pointer that can still improve the answer | O(n²) → O(n) |
| "in place, O(1) extra space" | Read pointer and write pointer | Avoids a second array |
| "palindrome" | Compare mirrored characters | — |
| "partition into two/three classes" | Low/high boundaries (Dutch flag) | Single pass, stable-ish |

### Learn — checklist

- [ ] **Concept** — Explain the array memory model: contiguous storage, O(1) indexing, O(n) insert/delete in the middle; Python strings are immutable.
- [ ] **Concept** — Explain what two pointers buys: replacing an O(n²) pair scan with one monotone pass when the input is sorted or the condition only moves one way.
- [ ] **Operations** — State the cost of index, append, middle insert/delete, slice copy, reverse and `s[::-1]`, and when an in-place answer is required.
- [ ] **Templates** — Write opposite-ends two pointers for a pair target on a sorted array.
- [ ] **Templates** — Write read/write pointers for in-place filtering (remove element, move zeroes, remove duplicates).
- [ ] **Templates** — Write in-place reversal and the three-step rotation (reverse all, reverse first k, reverse rest).
- [ ] **Templates** — Write a 26-slot count array with `ord(c) - ord('a')`.
- [ ] **Variants** — Recognise the triggers: "sorted + pair/triplet" → opposite ends; "in place, O(1) extra" → read/write; "three groups" → Dutch flag; "rotate/reverse" → reversal.
- [ ] **Variants** — Derive kSum from two pointers: sort, fix one element, two-pointer the rest, O(n^(k−1)), with exact duplicate-skip conditions.
- [ ] **Variants** — Write the Dutch national flag partition (three regions; don't advance `i` after swapping with `high`).
- [ ] **Pitfalls** — Choose `while l < r` vs `l <= r` by whether a single element can be the answer.
- [ ] **Pitfalls** — Use a list conversion once when you need to mutate a string.
- [ ] **Pitfalls** — Avoid boundary bugs by testing empty, length-1, all-equal and all-duplicate inputs.
- [ ] **Proof** — Prove opposite-ends pair search is correct (moving the smaller side cannot skip a valid pair), and state O(n) time, O(1) space, plus O(n log n) if you sort first.

### Concept drill

| Question | Answer |
|---|---|
| In 3Sum, why sort first? | Sorted order makes the two-pointer move decision valid and duplicates skippable |
| Why does Dutch flag not increment `i` after swapping with `high`? | The incoming element has not been examined yet |
| In `move zeroes`, what does the write pointer represent? | The next position for a non-zero element |
| Why is `rotate by reversal` correct? | Two reversals restore internal order while the outer reversal moves the block |
| When does the two-pointer pair trick fail? | Unsorted input, or when the condition is not monotone in the pointer move |
| `s[l:r]` inside a loop — hidden cost? | O(r-l) copy per iteration; can turn an O(n) algorithm into O(n²) |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Two Sum II — Input Array Is Sorted (LC 167) | Sorted pair, opposite ends | 12 min |
| Easy | Valid Palindrome (LC 125) | Mirrored compare, skip non-alnum | 10 min |
| Easy | Pascal's Triangle (LC 118) | Row simulation with previous row sums | 12 min |
| Easy | Remove Duplicates from Sorted Array (LC 26) | Read/write pointer gap | 10 min |
| Easy | Best Time to Buy and Sell Stock (LC 121) | Single pass tracking minimum buy price | 12 min |
| Easy | Sort Colors (LC 75) | Dutch National Flag, three regions | 15 min |
| Medium | Set Matrix Zeroes (LC 73) | First row/col as O(1) flags | 20 min |
| Medium | Next Permutation (LC 31) | Find pivot, swap successor, reverse tail | 20 min |
| Medium | Rotate Image (LC 48) | Transpose matrix + reverse each row | 20 min |
| Medium | 3Sum (LC 15) | Sort + fix one + two-pointer dedupe | 25 min |
| Medium | Container With Most Water (LC 11) | Move the shorter wall inward | 20 min |
| Medium | Rotate Array (LC 189) | Three reversals, O(1) space | 20 min |
| Medium | Find the Duplicate Number (LC 287) | Floyd cycle detection on array indices | 20 min |
| Medium | Repeat and Missing Number (InterviewBit / GFG) | Math equations (sum & sum of squares) or XOR | 20 min |
| Hard | Trapping Rain Water (LC 42) | Opposite ends with running max | 35 min |

### What interviewers probe

- Why is moving the shorter pointer in Container With Most Water guaranteed never to skip the optimal pair?
- How do you handle duplicate triplets in 3Sum without putting tuples into a set?
- In Trapping Rain Water, compare the O(n) space prefix-max solution against the O(1) space two-pointer invariant.
- What breaks in Find the Duplicate Number if you are not allowed to modify the input array?

> **Gate A2.** 3Sum and Trapping Rain Water solved unaided in the target time, with duplicate handling correct on the first run. You can explain why the pointer move is safe in Container With Most Water without hand-waving. You have written Rotate Array using O(1) extra space.

---

## Block A3 — Hashing · Days 6–8

**Objective.** Convert "find X while scanning" into O(1) lookups. Hashing is the single most reusable idea in screening interviews.

### Pattern card — hash map and hash set

| Use | Key | Value | Classic |
|---|---|---|---|
| Seen-before | element | index or count | Two Sum |
| Frequency | element | count | Valid Anagram |
| Grouping | canonical form | list of members | Group Anagrams |
| Prefix state | running sum | earliest index | Subarray Sum Equals K |
| Consecutive runs | element | run length | Longest Consecutive Sequence |
| Bijection | source char | target char (and reverse) | Isomorphic Strings |

### Learn — checklist

- [ ] **Concept** — Explain a hash table: hash function → bucket, collisions (chaining or open addressing), load factor and resizing.
- [ ] **Concept** — Explain the trade: O(n) extra space buys O(1) average "have I seen X?" in one pass.
- [ ] **Operations** — State "average O(1), worst O(n)" for insert, lookup and delete, and which keys are hashable (tuples yes, lists no).
- [ ] **Operations** — Choose between `set`, `dict`, `Counter` and `defaultdict` for a given need.
- [ ] **Templates** — Write the one-pass seen-map, knowing whether to check before or after storing, and why.
- [ ] **Templates** — Write frequency counting with `Counter`, including `+`, `-`, `&`, `|` and equality.
- [ ] **Templates** — Write grouping by a canonical key (sorted string, or a count tuple when sorting is too slow).
- [ ] **Templates** — Write prefix sum + hash map: "count subarrays with sum k" becomes "how often have I seen `prefix − k`".
- [ ] **Variants** — Recognise the triggers: "pair summing to", "group by equivalence", "subarrays with sum k", "first unique", "longest consecutive", "isomorphic/pattern".
- [ ] **Variants** — Use the earliest index for longest-subarray variants and the latest for shortest.
- [ ] **Variants** — Use the run-start guard (`x − 1 not in set`) so consecutive-sequence scans stay O(n).
- [ ] **Variants** — Use cyclic sort / index-as-hash when values lie in 1..n (place each value at index value−1, or mark by negating) for O(1) extra space.
- [ ] **Pitfalls** — Use two maps (or a map and a set) for a bijection.
- [ ] **Pitfalls** — Avoid unseeded prefix maps (`{0: 1}` for counting, `{0: -1}` for lengths) and mutating a dict while iterating over it.
- [ ] **Proof** — State O(n) time, O(n) space, and say when sorting (O(n log n), O(1) extra) is the better trade.

### Concept drill

| Question | Answer |
|---|---|
| In Two Sum, why store the index rather than the value? | You must return positions; the value is already the lookup key |
| Why is Longest Consecutive O(n) and not O(n log n)? | Sorting is avoided; each element is examined at most twice |
| What key makes Group Anagrams O(n·k) rather than O(n·k log k)? | A 26-length count tuple |
| Prefix sums + hash map: what do you store, and what do you initialise? | `{0: -1}` — the empty prefix, so subarrays starting at index 0 work |
| Why must Isomorphic Strings use two maps? | One direction only permits two sources mapping to one target |
| When is a set enough and a map unnecessary? | When you need existence, not position or count |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Two Sum (LC 1) | Seen-before complement map | 10 min |
| Easy | Valid Anagram (LC 242) | Frequency count array | 10 min |
| Easy | Isomorphic Strings (LC 205) | Two-way character bijection maps | 15 min |
| Medium | Group Anagrams (LC 49) | Canonical sorted key or 26-tuple | 20 min |
| Medium | 4Sum (LC 18) | Sort + two nested loops + two pointers | 25 min |
| Medium | Subarray Sum Equals K (LC 560) | Prefix sum + {0: 1} frequency map | 25 min |
| Medium | Longest Consecutive Sequence (LC 128) | HashSet + start-of-sequence lookup | 25 min |
| Medium | Largest Subarray with 0 Sum (GFG / LC 525) | Earliest prefix sum index map | 20 min |
| Medium | Count Subarrays with Given XOR K (InterviewBit / GFG) | Prefix XOR running count hashmap | 25 min |
| Medium | Continuous Subarray Sum (LC 523) | Prefix mod k + earliest index | 25 min |
| Medium | Find All Duplicates in an Array (LC 442) | Negate the value at index \|x\|−1 | 15 min |
| Medium | Find All Numbers Disappeared in an Array (LC 448) | Same marking; collect positives | 15 min |
| Hard | First Missing Positive (LC 41) | Cyclic sort into place, then scan | 30 min |

### What interviewers probe

- Why is Longest Consecutive Sequence O(n) even though there is a `while` loop nested inside the `for` loop?
- What fails in First Missing Positive if the array contains zeros, negatives, or values greater than `n`?
- How do you handle `k = 0` or negative numbers in Continuous Subarray Sum (`prefix % k`)?
- When does a hash map degrade to O(n) per lookup, and when should you switch to sorting or a trie?

> **Gate A3.** Subarray Sum Equals K and Longest Consecutive Sequence written in O(n) without hints. You can state the `{0: -1}` initialisation trick and explain why it exists. You can name three different "canonical key" strategies.

---

## Block A4 — Sliding window · Days 9–11

**Objective.** Master the variable-width window — the pattern with the highest ratio of interview frequency to conceptual difficulty.

### Pattern card — sliding window

| Variant | Condition | Template |
|---|---|---|
| Fixed size k | window length is constant | add right, remove left when `size > k` |
| Variable, longest | "longest subarray such that `<valid>`" | expand right; while invalid, shrink left; record after restore |
| Variable, shortest | "smallest window such that `<condition>`" | expand right; while valid, shrink left and record |
| Count of exact-k | "exactly k" | `atMost(k) - atMost(k-1)` |

> **The one sentence that matters:** the window is valid when a state variable satisfies the condition, and you shrink *while* it violates it. Everything else is bookkeeping.

### Learn — checklist

- [ ] **Concept** — Explain that a window `[l, r]` works only when validity is monotone: growing can only break it, shrinking can only fix it. Both pointers move forward only.
- [ ] **Operations** — Choose the window state: running sum, `Counter` with need/have, max frequency, or a monotonic deque (B3).
- [ ] **Templates** — Write the fixed-size window: add `a[r]`, remove `a[r−k]` once `r ≥ k`.
- [ ] **Templates** — Write the variable window for **longest**: expand `r`, shrink **while invalid**, record after shrinking.
- [ ] **Templates** — Write the variable window for **shortest**: expand `r`, shrink **while valid**, record inside the shrink loop.
- [ ] **Variants** — Recognise the triggers: "longest/shortest substring or subarray such that…", "at most k", "contains all of", "exactly length k".
- [ ] **Variants** — Derive "exactly K" as `atMost(K) − atMost(K−1)`.
- [ ] **Variants** — Use budget windows: valid while `len − max_freq ≤ k` (replacement/flip problems).
- [ ] **Variants** — Use `r − l + 1` at each step to count all valid subarrays ending at `r`.
- [ ] **Pitfalls** — Avoid recording the answer at the wrong moment (record after shrinking for longest, inside the shrink loop for shortest).
- [ ] **Pitfalls** — Avoid sliding windows when negative numbers break monotonicity (switch to prefix sums instead).
- [ ] **Pitfalls** — Avoid leaving zero-count keys in the counter, or `len(counter)` will be wrong.
- [ ] **Proof** — Prove O(n): each index enters and leaves the window at most once.

### Concept drill

| Question | Answer |
|---|---|
| Why do negative numbers break the variable window? | Shrinking no longer monotonically improves validity |
| In Minimum Window Substring, what does `formed` count? | Characters whose required frequency is exactly met |
| Why is "exactly K" computed as a difference? | Exactness is not monotone; "at most" is |
| What is the amortised cost per element? | O(1) — inserted once, removed at most once |
| Longest Repeating Character Replacement: what replaces `max_freq`? | Nothing — a stale `max_freq` is still valid for maximisation |
| Fixed window: what must you remove and when? | The element leaving, exactly when `r - l + 1 > k` |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Maximum Average Subarray I (LC 643) | Fixed window | 10 min |
| Medium | Longest Substring Without Repeating Characters (LC 3) | Variable longest + set | 20 min |
| Medium | Longest Repeating Character Replacement (LC 424) | Validity on len - maxfreq | 25 min |
| Medium | Permutation in String (LC 567) | Fixed window + count match | 25 min |
| Medium | Find All Anagrams in a String (LC 438) | Fixed window + count match | 25 min |
| Medium | Max Consecutive Ones III (LC 1004) | At most k flips | 20 min |
| Medium | Fruit Into Baskets (LC 904) | At most 2 distinct | 20 min |
| Medium | Minimum Size Subarray Sum (LC 209) | Shortest, positive numbers | 20 min |
| Hard | Minimum Window Substring (LC 76) | Need/have, shortest · formed == required; update only after shrinking | 40 min |
| Hard | Subarrays with K Different Integers (LC 992) | atMost(k) - atMost(k-1) | 40 min |

### What interviewers probe

- Why is this O(n) when there is a nested `while` loop inside the `for` loop?
- What changes if the array contains negative numbers, and which pattern replaces sliding window?
- In Longest Repeating Character Replacement, why do we never need to recompute `max_freq` when shrinking the window?
- Can you solve this with a fixed window instead, or does the condition require variable width?

> **Gate A4.** The template reproduced from memory in under 3 minutes. Minimum Window Substring solved in 40 with correctness on duplicates. You can explain in one sentence why negative numbers break the pattern and what to use instead.

---

## Block A5 — Prefix sums and Kadane · Days 12–14

**Objective.** Turn range queries into O(1) and contiguous-subarray problems into a single pass.

### Pattern card

| Technique | Precompute | Query | Use |
|---|---|---|---|
| 1D prefix sum | `P[i] = sum(a[:i])` | `sum(l..r) = P[r+1] - P[l]` | range sums |
| 2D prefix sum | `P[i][j] = sum of rows `<i`, cols `<j`` | inclusion–exclusion on four corners | submatrix sums |
| Difference array | `d[l] += v; d[r+1] -= v` | prefix scan gives the array | range updates |
| Kadane | running max ending here | — | maximum subarray |
| Prefix + hash | map of running sums | look up complement | subarray sum equals k |

### Learn — checklist

- [ ] **Concept** — Explain `prefix[i]` = sum of the first i elements, and range sum = `prefix[r+1] − prefix[l]`.
- [ ] **Concept** — Explain Kadane as DP: the best subarray ending at i either extends the one ending at i−1 or starts fresh.
- [ ] **Operations** — State the costs: 1D build O(n)/query O(1); 2D build O(mn)/query O(1); difference-array update O(1), rebuild O(n).
- [ ] **Templates** — Write a 1D prefix array with a leading zero.
- [ ] **Templates** — Derive and write 2D inclusion–exclusion.
- [ ] **Templates** — Write Kadane (`cur = max(x, cur + x)`, `best = max(best, cur)`).
- [ ] **Templates** — Write a difference array for range-add updates.
- [ ] **Variants** — Recognise the triggers: "many range-sum queries", "subarray sum equals/divisible by k", "apply range updates then read".
- [ ] **Variants** — Use modulo prefixes for divisibility, and XOR/product prefixes for those operations.
- [ ] **Variants** — Use both running max and running min for maximum-product subarray.
- [ ] **Variants** — Derive circular maximum subarray as `max(kadane, total − min_subarray)`, with the all-negative exception.
- [ ] **Pitfalls** — Avoid initialising Kadane with 0 instead of `a[0]`, or all-negative arrays break.
- [ ] **Proof** — State when prefix sums beat a sliding window (negatives, repeated offline queries).

### Concept drill

| Question | Answer |
|---|---|
| Why does Kadane work with all-negative arrays? | Because `cur = max(x, cur + x)` restarts at each element |
| Why does max-product need a min? | A negative times a negative becomes the new maximum |
| 2D prefix: why subtract two and add one? | The overlap region was subtracted twice |
| Difference array complexity for q updates? | O(1) per update, O(n) to materialise |
| Why store earliest index for "longest" and latest for "shortest"? | The gap between indices is the length |
| Prefix XOR: what is `a[l..r]`? | `P[r+1] ^ P[l]` |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Range Sum Query — Immutable (LC 303) | 1D prefix sum array | 10 min |
| Easy | Find Pivot Index (LC 724) | Left sum vs total minus left | 12 min |
| Easy | Maximum Subarray (LC 53) | Kadane's single pass running max | 12 min |
| Easy | Majority Element (> n/2) (LC 169) | Boyer-Moore voting algorithm | 15 min |
| Medium | Majority Element II (> n/3) (LC 229) | Boyer-Moore two candidate counters | 20 min |
| Medium | Product of Array Except Self (LC 238) | Prefix and suffix products, O(1) space | 20 min |
| Medium | Maximum Product Subarray (LC 152) | Kadane tracking both min and max | 20 min |
| Medium | Subarray Sums Divisible by K (LC 974) | Prefix mod k + frequency hashmap | 25 min |
| Medium | Range Sum Query 2D — Immutable (LC 304) | 2D inclusion-exclusion | 25 min |
| Medium | Contiguous Array (LC 525) | Map 0 to -1, prefix sum index map | 25 min |
| Hard | Reverse Pairs (LC 493) | Modified merge sort split counting | 35 min |
| Hard | Count Inversions in Array (GFG / LC 493 Var) | Merge sort inversion counting | 35 min |

### What interviewers probe

- What happens to Boyer–Moore voting (Majority Element II) if no element actually appears more than ⌊n/3⌋ times?
- In Maximum Product Subarray, how do zeros and odd counts of negative numbers affect your running state?
- In Reverse Pairs (LC 493), why must the counting step be separated from the merge step instead of folded into one loop?
- How would you support point updates alongside range-sum queries (prefix sum vs Fenwick tree)?

> **Gate A5.** 2D prefix written correctly on the first attempt, including boundary clamping. Kadane reproduced from memory. You can explain why the prefix-hashmap approach subsumes the sliding window when negatives appear.

---

## Block A6 — Binary search · Days 15–18

**Objective.** Never hand-roll a bisection again. One template, four variants, and the discipline to prove the invariant before coding.

### Pattern card — binary search

| Variant | Trigger | Invariant | Returns |
|---|---|---|---|
| Exact / lower bound | "first index where `a[i] >= x`" | `lo` is the smallest candidate | first true |
| Upper bound | "last index where `a[i] <= x`" | `hi` is the largest candidate | last true |
| Rotated array | "sorted then rotated" | one half is always sorted | pivot or target |
| On the answer | "minimum capacity / maximum speed such that feasible" | `feasible(x)` is monotone | smallest feasible `x` |

### Learn — checklist

- [ ] **Concept** — Explain that binary search needs a **monotone predicate** (false…false true…true), not just a sorted array. Each step halves the space while keeping an invariant.
- [ ] **Operations** — State O(log n) per search, and O(log(range) × cost of predicate) when searching on the answer.
- [ ] **Templates** — Write the half-open template (`lo, hi = 0, n; while lo < hi`).
- [ ] **Templates** — Write lower and upper bound, and `count(x) = upper − lower`; use `bisect` when allowed.
- [ ] **Templates** — Write binary search on the answer: predicate first, prove it monotone, then set the range (`lo = 1`, `hi = max/sum`).
- [ ] **Templates** — Write real-number binary search with a fixed iteration count.
- [ ] **Variants** — Recognise the triggers: "sorted", "minimise the maximum / maximise the minimum", "smallest x such that", "capacity/speed/days", "rotated".
- [ ] **Variants** — Use sorted-half identification on a rotated array: find the sorted half, then decide which half holds the target; with duplicates, shrink by one.
- [ ] **Variants** — Use virtual 1D indexing on a 2D sorted matrix, and neighbour comparison for peak finding.
- [ ] **Variants** — Know the hard variant: partition-based search across two arrays (median of two sorted arrays).
- [ ] **Pitfalls** — Avoid the three off-by-ones: `<` vs `<=`, `hi = mid` vs `mid − 1`, returning `lo` vs `hi` vs −1.
- [ ] **Pitfalls** — Avoid the infinite loop from `lo = mid` with a rounded-down mid (use `mid = (lo + hi + 1) // 2`).
- [ ] **Proof** — State the loop invariant and why the loop terminates.

### Concept drill

| Question | Answer |
|---|---|
| Why is binary search O(log n)? | The interval halves each iteration |
| What must be true for "search on the answer" to work? | The predicate is monotone: once true, true for all larger values |
| Difference between `lower` and `upper` bound? | `lower` returns the first `>= x`; `upper` the first `> x` |
| Why `lo + (hi - lo) // 2` in C++/Java? | Avoids integer overflow; Python cannot overflow |
| Sorted-rotated search: complexity with duplicates? | O(n) worst case when many equal elements force one-step narrowing |
| Real-valued search: stopping condition? | A fixed iteration count — `abs(hi-lo) < eps` can loop forever |
| When does the half-open template return `len(a)`? | When every element is `< x` — handle it explicitly |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Binary Search (LC 704) | Canonical invariant template | 8 min |
| Easy | Sqrt(x) (LC 69) | Integer binary search on answer | 12 min |
| Medium | Search in a 2D Matrix (LC 74) | Virtual 1D index mapping | 15 min |
| Medium | Single Element in a Sorted Array (LC 540) | Halves parity check on even/odd indices | 20 min |
| Medium | Find First and Last Position (LC 34) | Lower bound and upper bound bisection | 20 min |
| Medium | Search in Rotated Sorted Array (LC 33) | Sorted-half monotonic test | 25 min |
| Medium | Find Minimum in Rotated Sorted Array (LC 153) | Pivot search comparison with high | 20 min |
| Medium | Find Peak Element (LC 162) | Gradient / local monotonicity climb | 20 min |
| Medium | Koko Eating Bananas (LC 875) | Predicate feasibility search on speed | 30 min |
| Hard | Allocate Minimum Number of Pages (GFG / LC 410) | Feasibility check on max page limit | 35 min |
| Hard | Aggressive Cows (SPOJ / LC 1552) | Feasibility distance check on sorted stalls | 35 min |
| Hard | Matrix Median (InterviewBit / GFG) | Row-wise binary search count | 40 min |
| Hard | K-th Element of Two Sorted Arrays (GFG / LC 4 Var) | Partition invariant on two sorted arrays | 40 min |
| Hard | Median of Two Sorted Arrays (LC 4) | Partition cut balance condition | 45 min |

### What interviewers probe

- How do you prove that your binary search loop always terminates (especially when `lo` and `hi` differ by 1)?
- What changes in Search in Rotated Sorted Array when duplicates are allowed, and why does worst-case time become O(n)?
- In Binary Search on the Answer (Koko / Book Allocation), how do you pick safe `lo` and `hi` bounds and verify monotonicity?
- Why is Median of Two Sorted Arrays O(log min(m, n)) and what happens if you binary search on the larger array instead?

> **Gate A6.** Lower-bound template written from memory in 2 minutes. Two "search on the answer" problems solved where you wrote the predicate before the search. One rotated-array problem with duplicates handled. You can state why Median of Two Sorted Arrays is O(log min(m,n)) rather than O(log(m+n)).

---

## Block A7 — Sorting, selection, and intervals · Days 19–21

**Objective.** Know what `sort` costs, implement merge and quickselect, and own the interval pattern that appears in every scheduling-flavoured question.

### Pattern card — intervals

| Operation | Sort key | Rule |
|---|---|---|
| Merge overlapping | start ascending | if `next.start <= cur.end`, extend `cur.end = max(cur.end, next.end)` |
| Insert into sorted | — | three cases: before, overlapping, after |
| Max non-overlapping | end ascending (greedy) | pick the earliest-ending interval that does not overlap |
| Min rooms needed | start/end events | sweep line: +1 at start, −1 at end, track running max |
| Min removals | end ascending | count conflicts against the last kept end |

### Learn — checklist

- [ ] **Concept** — Explain stability and why comparison sorting can't beat Ω(n log n).
- [ ] **Operations** — State time, space and stability for merge sort, quicksort, heap sort, counting sort and Timsort (Python's: stable, O(n) on nearly sorted data).
- [ ] **Templates** — Write merge sort from memory.
- [ ] **Templates** — Write a partition plus quickselect with a random pivot.
- [ ] **Templates** — Write counting/bucket sort for bounded keys, O(n + k).
- [ ] **Templates** — Write interval merge (sort by start, one pass).
- [ ] **Templates** — Write the sweep line (separate start/end arrays, or +1/−1 events).
- [ ] **Variants** — Recognise the triggers: "kth largest" → quickselect/heap; "merge/insert intervals"; "rooms/overlaps at once" → sweep; "custom order" → comparator; "bounded values" → counting sort.
- [ ] **Variants** — Write a custom comparator with `functools.cmp_to_key`, and prefer `key=` when possible.
- [ ] **Variants** — Use merge sort to count inversions.
- [ ] **Pitfalls** — Avoid assuming overlap semantics: check whether touching intervals (`[1,2]` and `[2,3]`) overlap in this problem.
- [ ] **Proof** — Derive T(n) = 2T(n/2) + O(n) → O(n log n), and state quickselect's expected O(n) in one line.

### Concept drill

| Question | Answer |
|---|---|
| Merge sort vs quicksort: when is each preferable? | Merge for stability and linked lists; quick for in-place and cache locality |
| Why randomise the pivot? | Avoids the O(n²) adversarial case |
| Why sort intervals by start for merging? | Guarantees no later interval can begin before the current one is closed |
| Why sort by end for "max non-overlapping"? | Earliest finish leaves the most room — exchange argument |
| Sweep line for min rooms: what is the running max? | The maximum number of simultaneously active intervals |
| `Largest Number`: why `a+b` vs `b+a`? | Compare concatenations so the comparator is transitive |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Merge Sorted Array (LC 88) | Three pointers from the back | 12 min |
| Medium | Sort an Array (LC 912) | Merge sort or randomized quicksort | 25 min |
| Medium | Kth Largest Element in an Array (LC 215) | Quickselect or min-heap | 20 min |
| Medium | Merge Intervals (LC 56) | Sort by start + merge | 20 min |
| Medium | Insert Interval (LC 57) | Three-phase scan | 25 min |
| Medium | Meeting Rooms II (LC 253) | Sweep line or min-heap of end times | 25 min |
| Medium | Non-overlapping Intervals (LC 435) | Greedy by earliest end time | 20 min |
| Medium | Largest Number (LC 179) | Custom comparator · compare a+b vs b+a | 25 min |
| Hard | Meeting Rooms III (LC 2402) | Heaps + assignment simulation | 40 min |

### What interviewers probe

- Why is Quickselect O(n) on average (geometric series) yet O(n²) worst case, and how do you defend against adversarial input?
- In Meeting Rooms II, if a meeting ends at `t = 5` and another starts at `t = 5`, which event must be processed first?
- Why does sorting intervals by start time work for Merge Intervals but fail for Non-overlapping Intervals?
- In Largest Number (LC 179), how do you handle the all-zeros edge case (`[0, 0]` → `"0"`) and prove comparator transitivity?

> **Gate A7.** Merge sort written from memory and passing on a 10-element array. Kth largest via quickselect with an average-O(n) justification. All four interval variants classified correctly by their sort key without hesitation.

---

## Block A8 — String algorithms · Days 22–23

**Objective.** Handle the string problems that are not hashing or windows: palindromes, pattern matching, and parsing.

### Pattern card

| Problem shape | Technique | Complexity |
|---|---|---|
| Longest palindromic substring | Expand around centre | O(n²) time, O(1) space |
| Pattern in text | KMP / Z-function | O(n + m) |
| Multiple pattern equality | Rolling hash (Rabin–Karp) | O(n + m) average |
| Parse with grammar | Single pass with state | O(n) |
| Encode/decode | Length prefix or delimiter escaping | O(n) |

### Learn — checklist

- [ ] **Concept** — Explain why naive matching is O(nm), and how a prefix function or a rolling hash avoids re-scanning.
- [ ] **Operations** — State the costs: KMP and Z O(n+m); Rabin–Karp O(n+m) expected; expand-around-centre O(n²) time and O(1) space; Manacher O(n) (awareness only).
- [ ] **Templates** — Write expand-around-centre (2n−1 centres).
- [ ] **Templates** — Write the KMP `lps` array and matching.
- [ ] **Templates** — Write the Z-function.
- [ ] **Templates** — Write a polynomial rolling hash.
- [ ] **Variants** — Recognise the triggers: "find pattern", "repeated substring", "longest palindromic substring", "shortest palindrome by prepending" (KMP on `s + '#' + reverse(s)`).
- [ ] **Variants** — Use explicit state for parsing and simulation: read char by char, validate each piece, handle sign and limits.
- [ ] **Variants** — Use length-prefixed framing (`len#payload`) to encode and decode lists of arbitrary strings without delimiter collisions.
- [ ] **Variants** — Recognise regex/wildcard matching as DP (D3).
- [ ] **Pitfalls** — Avoid slicing and `s[::-1]` inside loops (O(n) each time).
- [ ] **Pitfalls** — Avoid skipping normalisation (`isalnum`, `lower`) or trusting a rolling-hash match without verifying the characters.
- [ ] **Proof** — Explain what `lps[i]` stores and why KMP never moves the text pointer backwards.

### Concept drill

| Question | Answer |
|---|---|
| Why does expand-around-centre need `2n-1` centres? | Odd and even length palindromes have different centres |
| What does the KMP `lps` array store? | Longest proper prefix that is also a suffix, for each prefix |
| Why is rolling hash not exact? | Hash collisions; verify candidates character by character |
| `atoi`: what must you clamp? | Values below −2³¹ and above 2³¹−1 |
| Encode/decode: why length-prefix instead of a delimiter? | Delimiters can occur inside the payload |
| When is `s[::-1] == s` insufficient? | It ignores case and non-alphanumerics in `Valid Palindrome` variants |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Valid Palindrome II (LC 680) | Two pointers with one mismatch skip | 15 min |
| Easy | Roman to Integer (LC 13) | Subtractive numeral pairs · subtractive pairs (IV, IX, XL, XC, CD, CM) | 12 min |
| Easy | Longest Common Prefix (LC 14) | Horizontal scanning or vertical scan | 15 min |
| Medium | Reverse Words in a String (LC 151) | In-place word token reversal | 20 min |
| Medium | String to Integer (atoi) (LC 8) | Deterministic state machine + clamping | 25 min |
| Medium | Implement strStr / KMP (LC 28) | Longest prefix which is suffix (LPS) | 30 min |
| Medium | Longest Palindromic Substring (LC 5) | Expand around 2n-1 potential centres | 25 min |
| Medium | Count and Say (LC 38) | Run-length string generation | 20 min |
| Medium | Compare Version Numbers (LC 165) | Two-pointer chunk numerical comparison | 20 min |
| Hard | Minimum Characters to Make Palindromic (GFG / LC 214) | KMP LPS on s + '#' + rev(s) | 35 min |

### What interviewers probe

- Why does building KMP's `lps` array take O(m) time despite the inner `while` loop?
- How do you handle hash collisions in Rabin–Karp, and what is its worst-case complexity if every window collides?
- In Longest Palindromic Substring, why is expand-around-centre O(1) space while DP is O(n²), and when would you mention Manacher's?
- What edge cases break naive `atoi` parsers (leading whitespace, multiple signs, overflow clamping, trailing non-digits)?

> **Gate A8.** Expand-around-centre and KMP both written from memory on the same day, and you can say which you would choose under time pressure and why. `atoi` passes the overflow cases. You can encode and decode a list containing delimiters.

---

## Phase A review day · Day 24

No new material. Four hours, structured:

| Block | Activity |
|---|---|
| 1 · Blank page | Write from memory: binary search (both bounds), sliding window, Kadane, merge intervals, KMP `lps`. |
| 2 · Ledger replay | Every `open` row in the weakness ledger. Re-solve without looking. |
| 3 · Speed set | 4 easy problems in 60 minutes, exactly 15 each. |
| 4 · Explain out loud | Record yourself answering: "when do you use a sliding window versus prefix sums?" and "why is binary search on the answer valid?" |

**Phase A gate — all must be true before Day 25:**

- [ ] Templates from memory: binary search (lower bound), variable sliding window, Kadane, interval merge.
- [ ] ≥ 58 of the ~83 Phase A problems attempted, ≥ 33 at T2 or better.
- [ ] Ledger is current, every row has scheduled re-solve dates (D+2, D+7, D+21).
- [ ] Checkpoint 1 passed (Day 24).
