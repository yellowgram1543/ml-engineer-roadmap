# PHASE B — LINKED STRUCTURES, TREES, RECURSION

**DSA 100-Day Plan · Days 25–45 · Blocks B1–B7**

> **Phase goal.** Move from linear scans to pointer manipulation and recursion. This phase contains the two places candidates most often freeze — writing a linked-list reversal without losing the tail, and writing a recursive tree traversal with correct return values — plus the stack and heap patterns that carry half of the medium-difficulty question pool.

---

## Phase dashboard

| Item | Details |
|---|---|
| **Phase** | B — Linked structures, trees, recursion |
| **Days** | 25–45 |
| **Blocks** | B1 linked lists · B2 stacks and monotonic stack · B3 queues and deques · B4 heaps · B5 binary trees · B6 binary search trees · B7 backtracking I |
| **New problems** | 87 |
| **Checkpoint** | Day 45 — 120 minutes, 3 problems (checkpoint 2) |
| **Outcome** | Manipulate pointers without losing references, write every tree traversal both recursively and iteratively, and generate combinations under a recursion template you can reproduce cold. |

**Prerequisites.** Phase A gate passed. Specifically: you can write a loop invariant, you are fluent with `None` checks, and you can state complexity before coding.

---

## Block B1 — Linked lists · Days 25–27

**Objective.** Pointer surgery with no index safety net. Every bug here is a lost reference or a wrong order of assignment.

### Pattern card — linked list

| Pattern | Setup | Key move |
|---|---|---|
| Traverse and mutate | — | Save `nxt` **before** rewiring |
| Dummy node | `dummy = ListNode(0, head)` | Removes all head-is-special cases |
| Fast/slow | `slow = fast = head` | `slow` lands mid; with `fast = head.next` it lands at the end of the first half |
| Reverse in place | `prev, cur = None, head` | Three-pointer rotation |
| Reverse a segment | walk to `left-1` first | Splice with `prev`, `cur`, `nxt` |
| Merge two | dummy tail | Advance the smaller; append the remainder |
| Cycle detection | Floyd | Meeting point, then reset one pointer to head |

### Learn — checklist

- [ ] **Concept** — Explain a node (value + `next`) and singly vs doubly vs circular lists, and why there is no random access.
- [ ] **Operations** — State the costs: insert/delete at head O(1); at a known node O(1) (doubly) or O(1) with its predecessor (singly); search/index O(n). Compare with arrays.
- [ ] **Templates** — Write traversal and the dummy (sentinel) head for any problem where the head can change.
- [ ] **Templates** — Write iterative reversal (4 lines) and recursive reversal.
- [ ] **Templates** — Write fast/slow pointers for the middle node, and choose deliberately between `fast = head` and `fast = head.next` for even lengths.
- [ ] **Templates** — Write a gap of n between two pointers (nth node from the end in one pass).
- [ ] **Variants** — Recognise the triggers: "reverse (part of) a list / in k-groups", "cycle", "middle / palindrome list", "merge sorted lists", "nth from end", "reorder".
- [ ] **Variants** — Use Floyd's cycle detection and find the entry.
- [ ] **Variants** — Use a hash map plus a doubly linked list with sentinels to design an O(1) LRU cache.
- [ ] **Pitfalls** — Avoid violating the order rule: save `nxt = cur.next` before `cur.next = prev`.
- [ ] **Pitfalls** — Use `is None`; avoid losing the head or mutating a node you still need.
- [ ] **Proof** — Prove why Floyd's pointers meet, and why resetting one to `head` finds the entry. State the O(n) stack cost of recursive solutions.

### Concept drill

| Question | Answer |
|---|---|
| Why a dummy node? | It makes "insert at head" and "remove head" ordinary cases |
| In Floyd's algorithm, why does resetting to `head` work? | The distance from head to entry equals the distance from the meeting point to entry |
| Iterative reversal: what are the three variables? | `prev`, `cur`, `nxt` — and the order of the two assignments matters |
| Why is finding the middle ambiguous for even length? | Two valid middles; `fast = head.next` biases to the first half's end |
| LRU: why doubly linked? | Deletion requires the previous node, which a singly linked list cannot give in O(1) |
| Copy-with-random: why can't you just clone recursively? | Cycles between random pointers cause infinite recursion without a visited map |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Reverse Linked List (LC 206) | Three-pointer pointer reversal | 10 min |
| Easy | Middle of the Linked List (LC 876) | Fast and slow runner pointers | 10 min |
| Easy | Merge Two Sorted Lists (LC 21) | Dummy head + tail pointer splice | 12 min |
| Easy | Linked List Cycle (LC 141) | Floyd's cycle-finding tortoise and hare | 12 min |
| Easy | Delete Node in a Linked List (LC 237) | Copy next value and skip next pointer | 8 min |
| Easy | Intersection of Two Linked Lists (LC 160) | Dual pointer traversal with length switch | 15 min |
| Easy | Palindrome Linked List (LC 234) | Find middle, reverse half, compare | 20 min |
| Medium | Remove Nth Node From End of List (LC 19) | Fast runner n-step lead gap | 20 min |
| Medium | Linked List Cycle II (LC 142) | Floyd cycle detection and meeting node | 20 min |
| Medium | Rotate List (LC 61) | Connect tail to head, break at k | 20 min |
| Medium | Add Two Numbers (LC 2) | Traverse with carry propagation | 20 min |
| Medium | Copy List with Random Pointer (LC 138) | Interweave nodes or hash map clone · old→new map, or interleaving for O(1) space | 30 min |
| Medium | Flattening a Linked List (GFG / LC 430 Var) | Merge sorted sublists recursively | 30 min |
| Hard | LRU Cache (LC 146) | Hash map + Doubly Linked List in O(1) | 35 min |
| Hard | Reverse Nodes in k-Group (LC 25) | Segment reversal with count lookahead | 35 min |

### What interviewers probe

- Why must Floyd's cycle-entry reset work mathematically (distance `a` from head to entry equals `k·c - b` from meeting point)?
- How does Copy List with Random Pointer achieve O(1) extra space without a hash map, and how do you restore the original list?
- In LRU Cache, what happens if you forget to remove the evicted key from the hash map as well as the doubly linked list?
- In Reverse Nodes in k-Group, how do you avoid reversing a trailing partial group of fewer than `k` nodes?

> **Gate B1.** Reverse, reverse-II, and reorder written without losing a node on the first run. Floyd entry-point derived on paper, not memorised. LRU Cache passes `get`/`put` with capacity 1 and capacity 2.

---

## Block B2 — Stacks and the monotonic stack · Days 28–30

**Objective.** Use a stack whenever the answer depends on "the most recent unresolved thing" — and recognise the monotonic-stack family on sight.

### Pattern card — monotonic stack

| Question shape | Stack holds | Pop condition |
|---|---|---|
| Next greater element | indices of unresolved elements | `a[stack[-1]] < a[i]` |
| Previous smaller | indices, increasing values | `a[stack[-1]] >= a[i]` |
| Largest rectangle | indices, increasing heights | `height[stack[-1]] > height[i]` |
| Daily temperatures | indices | same as next greater |
| Remove k digits / smallest subsequence | indices, increasing digits | `digit[stack[-1]] > digit[i]` |
| Trapping rain water | indices, decreasing heights | `height[stack[-1]] <= height[i]` |

> **The one sentence:** a monotonic stack maintains a set of *candidates* that could still be the answer for some future element, and discards a candidate the moment a better one arrives.

### Learn — checklist

- [ ] **Concept** — Explain LIFO and the two signals for a stack: nesting (last opened closes first) and "nearest previous/next greater or smaller".
- [ ] **Operations** — State O(1) push/pop/peek with a Python list; store **indices**, not values, when widths or distances matter.
- [ ] **Templates** — Write the matching/nesting stack.
- [ ] **Templates** — Write a min-stack (value + running min pairs, or two stacks).
- [ ] **Templates** — Write the monotonic stack: `while stack and cond: pop and record; push i`.
- [ ] **Templates** — Write postfix (RPN) evaluation.
- [ ] **Variants** — Recognise the triggers: "valid/balanced", "next greater/smaller", "span", "largest area/histogram", "smallest result after removing k", "decode nested".
- [ ] **Variants** — Use a `2n` loop with `i % n` for circular arrays.
- [ ] **Variants** — Use an increasing stack with a removal budget for "lexicographically smallest after k removals" (strip leading zeros, empty → `"0"`).
- [ ] **Variants** — Use two stacks (counts and partial strings) or recursion to decode nested encoded strings.
- [ ] **Pitfalls** — Avoid popping operands in the wrong order (`b` then `a`, compute `a op b`) and guard every pop against an empty stack.
- [ ] **Proof** — Prove the monotonic stack is O(n) amortised (each index is pushed and popped once). Know when a stack is the wrong tool (arbitrary removal plus min/max → heap).

### Concept drill

| Question | Answer |
|---|---|
| Why is the monotonic stack O(n)? | Each index is pushed and popped at most once |
| In largest rectangle, why append a sentinel 0? | It forces all remaining bars to be popped at the end |
| Width after popping index `j` at position `i`? | `i - stack[-1] - 1` — the previous smaller element bounds the left side |
| Min stack: why pairs rather than a single min variable? | The minimum must be restored after a pop |
| RPN: why `b` then `a`? | Subtraction and division are not commutative |
| Remove K Digits: what happens if k remains after the scan? | Truncate the tail |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Valid Parentheses (LC 20) | Stack top matching brackets | 10 min |
| Easy | Implement Min Stack (LC 155) | Value and running minimum pairs | 15 min |
| Easy | Next Greater Element I (LC 496) | Monotonic decreasing stack with hashmap | 15 min |
| Easy | Next Smaller Element (InterviewBit / GFG) | Monotonic stack looking for smaller element | 15 min |
| Medium | Daily Temperatures (LC 739) | Monotonic stack storing unresolved indices | 20 min |
| Medium | Next Greater Element II (LC 503) | Monotonic stack with 2n circular loop | 20 min |
| Medium | Online Stock Span (LC 901) | Monotonic stack storing (price, span) | 20 min |
| Medium | Asteroid Collision (LC 735) | Stack collision resolution with signs | 25 min |
| Medium | The Celebrity Problem (LC 277) | Stack elimination or two-pointer candidate | 25 min |
| Medium | Sort a Stack (GFG / Recursion) | Recursion-based insertion sort | 20 min |
| Hard | Largest Rectangle in Histogram (LC 84) | Monotonic stack with sentinel zero · sentinel 0; width i − stack[-1] − 1 | 35 min |
| Hard | LFU Cache (LC 460) | Frequency map + DLL per frequency tier | 40 min |

### What interviewers probe

- Why is Largest Rectangle in Histogram O(n) when there is an inner `while` loop popping bars?
- How do you handle duplicate bar heights in a monotonic stack (strict `<` vs `<=` pop condition)?
- In LFU Cache, why do you need `min_freq` tracking alongside per-frequency doubly linked lists to stay O(1)?
- In Min Stack, can you achieve O(1) extra space (without storing pairs) by encoding deltas, and what overflow caveat applies?

> **Gate B2.** Largest Rectangle in Histogram written with the sentinel and the width formula correct on the first run. You can state the pop condition for four different monotonic variants without notes. Remove K Digits produces "0" rather than "" for the all-zeros case.

---

## Block B3 — Queues, deques, and BFS on implicit graphs · Days 31–33

**Objective.** Recognise when "shortest" implies BFS, and use a monotonic deque for the window-maximum family.

### Pattern card

| Structure | Operation win | Use |
|---|---|---|
| `deque` | O(1) both ends | BFS frontier, sliding window maximum |
| Circular queue | fixed capacity | design questions |
| Two stacks as a queue | amortised O(1) | design + amortisation argument |
| Monotonic deque | window max/min in O(n) | Sliding Window Maximum |
| BFS | shortest path in unweighted graphs | grids, word transformations, state search |

### Learn — checklist

- [ ] **Concept** — Explain FIFO, a deque as double-ended, and why BFS finds shortest paths in **unweighted** graphs (it explores by distance).
- [ ] **Operations** — State `deque.append`/`popleft` O(1) versus `list.pop(0)` O(n).
- [ ] **Templates** — Write BFS with `visited` marked **on enqueue**.
- [ ] **Templates** — Write level-by-level BFS using `len(queue)` at the start of each level.
- [ ] **Templates** — Write the monotonic deque for window maximum (indices; pop smaller from the back, expired from the front).
- [ ] **Templates** — Write a queue from two stacks, and a circular queue (head + count modulo capacity).
- [ ] **Variants** — Recognise the triggers: "minimum steps/moves", "shortest transformation", "nearest X from many sources" (multi-source BFS), "maximum in every window".
- [ ] **Variants** — Use explicit state tuples for state-space BFS (position, keys, remaining budget).
- [ ] **Pitfalls** — Avoid marking visited on dequeue (duplicate work) and leaving needed fields out of the state.
- [ ] **Proof** — Explain why a deque beats a heap for a fixed window (O(1) amortised vs O(log k)), and why the two-stack queue is O(1) amortised.

### Concept drill

| Question | Answer |
|---|---|
| Why mark visited at enqueue time? | Otherwise the same node can enter the queue many times |
| Sliding Window Maximum: what does the deque hold? | Index of the maximum candidate, in decreasing value order |
| When to use BFS instead of DFS? | When you need the shortest number of steps in an unweighted graph |
| Two-stack queue: amortised cost per operation? | O(1) — each element moves at most once |
| Circular queue: what does `count` prevent? | Confusing full with empty when `head == tail` |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Implement Queue using Stacks (LC 232) | In-stack and out-stack amortised O(1) | 15 min |
| Easy | Implement Stack using Queues (LC 225) | Single queue rotation or two queues | 15 min |
| Easy | Number of Recent Calls (LC 933) | Deque sliding timestamp window | 12 min |
| Medium | Design Circular Queue (LC 622) | Fixed array with head/tail modulo index | 20 min |
| Medium | Sliding Window Maximum (LC 239) | Monotonic decreasing deque of indices | 30 min |
| Medium | Rotting Oranges (LC 994) | Multi-source BFS with time-level queue | 25 min |
| Medium | 01 Matrix (LC 542) | Multi-source BFS expanding from all zeros | 25 min |
| Medium | Open the Lock (LC 752) | BFS level traversal with visited deadends | 30 min |
| Hard | Sliding Window Median (LC 480) | Two heaps with lazy deletion or multiset | 40 min |

### What interviewers probe

- Why does marking `visited` on dequeue instead of enqueue cause TLE or memory blowup on grids?
- In Sliding Window Maximum, why does the monotonic deque beat a max-heap in asymptotic time (O(n) vs O(n log k))?
- In Implement Queue using Stacks, prove the O(1) amortised cost using the banker's / accounting method.
- In multi-source BFS (Rotting Oranges / 01 Matrix), why must all initial sources be enqueued before the first level pops?

> **Gate B3.** Sliding Window Maximum in O(n) from memory. You can explain, in one sentence, why deque beats heap for a fixed window. Every BFS you write marks visited on enqueue.

---

## Block B4 — Heaps and top-k · Days 34–36

**Objective.** Stop sorting when you only need the top k. Recognise the "streaming + order" signal that says heap.

### Pattern card — heap

| Signal | Structure | Complexity |
|---|---|---|
| "k largest / k closest" | size-k **min**-heap | O(n log k) |
| "k smallest" | size-k **max**-heap (negate) | O(n log k) |
| "merge k sorted" | min-heap of heads | O(N log k) |
| "running median" | max-heap of low half + min-heap of high half | O(log n) per insert |
| "schedule with a limit" | heap keyed by deadline/profit | depends |
| "repeatedly take the largest" | max-heap | O(log n) per op |

### Learn — checklist

- [ ] **Concept** — Explain a binary heap: a complete tree stored in an array (children at 2i+1 and 2i+2), with the heap property; `heapq` is a min-heap.
- [ ] **Operations** — State push/pop O(log n), peek O(1), `heapify` O(n) vs n pushes O(n log n), and that arbitrary deletion needs lazy deletion.
- [ ] **Templates** — Write a size-k heap for the k largest (pop when `len > k`).
- [ ] **Templates** — Write a max-heap by negation, with tie-breaking tuples and a counter for unorderable items.
- [ ] **Templates** — Write the two-heap running median, with its size invariant and rebalancing.
- [ ] **Templates** — Write k-way merge with `(value, list_index, node)`.
- [ ] **Variants** — Recognise the triggers: "k largest/smallest/closest/most frequent", "running median", "merge k sorted", "always process the cheapest next", "drop the worst so far".
- [ ] **Variants** — Use greedy with a heap: keep chosen items in a heap and evict the worst when a limit is exceeded (e.g. drop the longest course when over capacity).
- [ ] **Pitfalls** — Explain why the k **largest** use a **min**-heap (to evict the weakest survivor).
- [ ] **Proof** — State when a heap beats sorting (k ≪ n, streaming), and when quickselect beats a heap (one-off, O(n) average, mutates the array).

### Concept drill

| Question | Answer |
|---|---|
| Why is top-k with a heap O(n log k) and not O(n log n)? | The heap never exceeds size k |
| Why a min-heap for the k largest? | The smallest survivor is the next eviction candidate, and it must be at the root |
| Running median: what is the rebalancing rule? | Move the root of the larger heap into the smaller until the size gap is ≤ 1 |
| When does `heapq` fail on tuples? | When the second element is unorderable — add a monotonic counter |
| Merge k lists: what goes in the heap? | One node per list, compared by value |
| When is sorting simpler than a heap? | When you need the full order or n is small |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Kth Largest Element in a Stream (LC 703) | Size-k min-heap tracking threshold | 15 min |
| Easy | Last Stone Weight (LC 1046) | Max-heap simulation via negated values | 12 min |
| Medium | Top K Frequent Elements (LC 347) | Counter + min-heap or bucket sort O(n) | 25 min |
| Medium | K Closest Points to Origin (LC 973) | Max-heap of size k on Euclidean distance | 20 min |
| Medium | Maximum Sum Combination (InterviewBit / GFG) | Max-heap + visited index set on sorted arrays | 25 min |
| Medium | Reorganize String (LC 767) | Max-heap tracking counts with cooldown slot | 30 min |
| Medium | Furthest Building You Can Reach (LC 1642) | Min-heap of largest ladder allocations | 35 min |
| Hard | Merge k Sorted Lists (LC 23) | Min-heap of current node heads | 35 min |
| Hard | Find Median from Data Stream (LC 295) | Two balanced heaps (max-heap + min-heap) | 40 min |
| Hard | IPO (LC 502) | Two heaps: min-capital and max-profit | 40 min |

### What interviewers probe

- Why is `heapq.heapify` O(n) rather than O(n log n)?
- In Find Median from Data Stream, what changes if 99% of numbers fall in `[0, 100]` (counting array / bucket optimisation)?
- How does lazy deletion work when a problem requires removing an arbitrary element from a heap (e.g. Sliding Window Median)?
- When does Quickselect beat a size-k heap for Top-K, and when does a heap win (streaming / immutability / worst-case bounds)?

> **Gate B4.** Running median with correct rebalancing on the first run, tested on even and odd insert counts. You can justify O(n log k) out loud. You can say when quickselect or bucket sort beats a heap.

---

## Block B5 — Binary trees · Days 37–40

**Objective.** The most-tested topic after arrays. Own four traversals, recursive and iterative, and the return-value discipline that makes tree recursion mechanical.

### Pattern card — tree recursion

| Question shape | Return value | Recurrence |
|---|---|---|
| Depth / count | a number from each subtree | `1 + max(left, right)` |
| Path through a node | contribution upward + global best | global update at the node, return the better single branch |
| Validate structure | boolean + auxiliary info | return `(valid, min, max)` or use bounds |
| Collect paths | void + mutable path list | push, recurse, pop |
| Level-based | BFS queue | process `len(queue)` per level |
| Build from traversals | index bounds | preorder gives root; inorder splits left/right |

### Learn — checklist

- [ ] **Concept** — Explain root, leaf, depth, height, and full / complete / perfect / balanced trees, and that height ranges from log n to n.
- [ ] **Operations** — State traversal as O(n) time and O(h) space, and what h is for balanced vs skewed trees.
- [ ] **Templates** — Write all four traversals recursively (pre, in, post, level).
- [ ] **Templates** — Write iterative inorder, preorder and postorder.
- [ ] **Templates** — Write BFS level processing with `len(queue)` (and a direction flag for zigzag).
- [ ] **Templates** — Write the return-value DFS: each call returns one value upward and may update a global answer.
- [ ] **Variants** — Recognise the triggers: "path sum", "diameter / longest path", "depth", "LCA", "serialise", "build from traversals", "left/right view".
- [ ] **Variants** — Use "global answer + return a single branch" (maximum path sum, diameter), returning `max(0, child)` to drop negative branches.
- [ ] **Variants** — Write LCA: if both subtrees return non-null, the current node is the LCA.
- [ ] **Variants** — Write serialisation with preorder plus null markers, and tree reconstruction from preorder + inorder with an index map.
- [ ] **Pitfalls** — Avoid recursion-depth overflow on skewed trees; handle null children; don't mix up depth and height.
- [ ] **Proof** — Explain why preorder + inorder determine a unique tree.

### Concept drill

| Question | Answer |
|---|---|
| Preorder + inorder vs preorder alone: why is one enough to reconstruct and the other not? | Inorder fixes the left/right split; preorder alone is ambiguous |
| Maximum Path Sum: why `max(0, branch)`? | A negative branch should be dropped, not carried |
| LCA: what does a null return mean? | Neither target found in that subtree |
| Diameter: what are you counting, nodes or edges? | Edges — `left_depth + right_depth` at the node |
| Why does iterative postorder need two stacks? | Root must be visited after both children; the second stack reverses the root-right-left order |
| When is BFS better than DFS? | Level questions, minimum depth, and any question about "closest" node |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Maximum Depth of Binary Tree (LC 104) | DFS postorder depth: 1 + max(L, R) | 8 min |
| Easy | Same Tree (LC 100) | Simultaneous structural DFS matching | 10 min |
| Easy | Invert Binary Tree (LC 226) | Swap left and right children recursively | 10 min |
| Easy | Symmetric Tree (LC 101) | Mirror recursion on dual roots | 12 min |
| Easy | Diameter of Binary Tree (LC 543) | Postorder global diameter updates | 20 min |
| Medium | Binary Tree Level Order Traversal (LC 102) | BFS queue level-by-level processing | 15 min |
| Medium | Binary Tree Zigzag Level Order Traversal (LC 103) | BFS levels with alternating reverse | 20 min |
| Medium | Binary Tree Right Side View (LC 199) | Level order collecting rightmost element | 18 min |
| Medium | Boundary Traversal of Binary Tree (LC 545) | Left boundary + leaves + reverse right boundary | 30 min |
| Medium | Top View of Binary Tree (GFG / LC 314 Var) | BFS queue tracking horizontal coordinate | 25 min |
| Medium | Bottom View of Binary Tree (GFG / LC 314 Var) | BFS horizontal coordinate map overwriting | 25 min |
| Medium | Maximum Width of Binary Tree (LC 662) | BFS with 0-based node indexing | 25 min |
| Medium | Lowest Common Ancestor of a Binary Tree (LC 236) | Subtree result matching both targets | 25 min |
| Medium | Construct Tree from Preorder and Inorder (LC 105) | Root from preorder, split inorder via map | 30 min |
| Medium | Construct Tree from Inorder and Postorder (LC 106) | Root from postorder, split inorder via map | 30 min |
| Hard | Binary Tree Maximum Path Sum (LC 124) | Global max path with max(0, gain) | 35 min |
| Hard | Serialize and Deserialize Binary Tree (LC 297) | Preorder string with sentinel null tokens | 40 min |

### What interviewers probe

- In Binary Tree Maximum Path Sum, what breaks if all node values are negative and you initialise `best = 0`?
- Why can you reconstruct a binary tree from Preorder + Inorder, yet Preorder + Postorder is only unique for full binary trees?
- In Lowest Common Ancestor, what happens if one of `p` or `q` might NOT exist in the tree?
- How does Morris traversal achieve O(1) extra space, and why must it restore the temporary right pointers before finishing?

> **Gate B5.** All four traversals written recursively and iteratively from memory. Maximum Path Sum correct with negative-node tests. Serialize/deserialize round-trips a random tree of 100 nodes including duplicates.

---

## Block B6 — Binary search trees · Days 41–42

**Objective.** Exploit the ordering invariant, and know exactly when a BST degrades to a linked list.

### Pattern card — BST

| Operation | Rule | Complexity (balanced) |
|---|---|---|
| Search | go left if `target < node.val` | O(h) = O(log n) |
| Insert | descend to a null slot | O(h) |
| Delete | 0/1/2 children; 2 children → successor | O(h) |
| Validate | bounds, not just parent comparison | O(n) |
| kth smallest | inorder yields sorted order | O(h + k) |
| Range sum | prune branches outside `[lo, hi]` | O(h + k) |

### Learn — checklist

- [ ] **Concept** — Explain that the BST property holds for **whole subtrees**, so an inorder traversal is sorted.
- [ ] **Operations** — State search/insert/delete as O(h), worst O(n) on sorted inserts; know that balanced trees (AVL, red-black) keep it O(log n), and that Python has no built-in one (use `bisect` or `sortedcontainers`).
- [ ] **Templates** — Write validation with `(low, high)` bounds.
- [ ] **Templates** — Write insert, and delete with the inorder successor for two children.
- [ ] **Templates** — Write the BST iterator (explicit stack, amortised O(1)).
- [ ] **Templates** — Write balanced BST construction from a sorted array (middle as root).
- [ ] **Variants** — Recognise the triggers: "kth smallest", "range sum/count", "successor/predecessor", "closest value", "two-sum in a BST".
- [ ] **Variants** — Use an inorder counter for kth smallest, and prune whole subtrees for range queries.
- [ ] **Pitfalls** — Avoid parent-only validation (draw the counterexample); decide a policy for duplicates.
- [ ] **Proof** — State when a BST beats a hash map: ordered operations, ranges, successor/predecessor.

### Concept drill

| Question | Answer |
|---|---|
| Why does parent-only validation fail? | A node deep in the left subtree can still exceed an ancestor's bound |
| Inorder gives you what for a BST? | A sorted sequence |
| Delete with two children: which replacement? | Inorder successor (or predecessor) — both preserve the invariant |
| Why is a BST better than a hash map for range queries? | Ordering supports O(log n) bounds and traversal in key order |
| What is the amortised cost of BST Iterator's `next`? | O(1) — each node is pushed and popped once |
| How do you build a balanced BST from a sorted array? | Recursively pick the middle element |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Easy | Search in a Binary Search Tree (LC 700) | Directional BST descent | 8 min |
| Easy | Lowest Common Ancestor of a BST (LC 235) | Branching split point check | 15 min |
| Easy | Convert Sorted Array to BST (LC 108) | Pick midpoint as root, divide and conquer | 20 min |
| Easy | Range Sum of BST (LC 938) | Directional range pruning | 15 min |
| Medium | Validate Binary Search Tree (LC 98) | Pass valid (low, high) range bounds | 20 min |
| Medium | Kth Smallest Element in a BST (LC 230) | Inorder traversal counter or stack | 22 min |
| Medium | Two Sum IV - Input is a BST (LC 653) | Dual BST iterators or hash set lookup | 20 min |
| Medium | Populating Next Right Pointers (LC 116) | Level traversal or parent next links | 20 min |
| Medium | Ceil and Floor in a BST (GFG / LC 700 Var) | Directional tracking of closest bounds | 20 min |
| Medium | Binary Search Tree Iterator (LC 173) | Explicit stack mimicking inorder descent | 25 min |
| Hard | Recover a Binary Search Tree (LC 99) | Inorder traversal finding two swapped nodes | 35 min |
| Hard | Size of the Largest BST in Binary Tree (LC 333) | Bottom-up return of (isBST, size, min, max) | 35 min |

### What interviewers probe

- What counterexample breaks naive BST validation that only checks `left.val < node.val < right.val`?
- In Kth Smallest Element in a BST, how would you optimise repeated `kthSmallest` calls if the BST is modified frequently (augmented subtree sizes)?
- In Recover Binary Search Tree, how do you distinguish two adjacent swapped nodes from two non-adjacent swapped nodes during inorder traversal?
- In BST Iterator, why is space O(h) rather than O(n), and what is the worst-case time of a single `next()` call versus amortised?

> **Gate B6.** Validate BST passes the deep-violation counterexample. Delete-node handles all three cases. You can explain why degenerate insertion is O(n) and what a balanced tree buys.

---

## Block B7 — Backtracking I · Days 43–44

**Objective.** One recursion template that generates every combination, permutation, and subset — with correct duplicate handling.

### Pattern card — backtracking

| Problem | Loop structure | Dedupe rule |
|---|---|---|
| Subsets | include/exclude or loop from `start` | sort + skip `i > start and a[i] == a[i-1]` |
| Combinations | loop from `start` to `n - k + remaining` | none needed |
| Permutations | swap or `used[]` array | sort + skip equal unused neighbours |
| Combination sum (reuse) | recurse with the same `i` | sort + skip duplicates at the same level |
| Parentheses | two counters, not a list | prune when `close > open` |

> **Template.** `def backtrack(start, path): if done: record; for i in range(start, n): if skip(i): continue; path.append(a[i]); backtrack(next(i), path); path.pop()`
> The three decisions that define every variant: **what is `start`**, **what is the skip condition**, **when do you record**.

### Learn — checklist

- [ ] **Concept** — Explain backtracking as DFS over a decision tree: choose → explore → un-choose, where the state is the path plus the remaining choices.
- [ ] **Operations** — State complexity as (nodes in the decision tree) × (work per node): subsets 2ⁿ, permutations n!, combinations C(n, k).
- [ ] **Templates** — Write the universal template (`append`, recurse, `pop`).
- [ ] **Templates** — Write subsets (start index), combinations (start index plus size check) and permutations (`used[]`).
- [ ] **Variants** — Recognise the triggers: "all possible", "generate every", "all combinations/permutations/partitions", "place n items under constraints".
- [ ] **Variants** — Use sorting plus duplicate skipping (`a[i] == a[i−1]`, with `not used[i−1]` for permutations) to deduplicate.
- [ ] **Variants** — Use `i` instead of `i + 1` in the recursive call when element reuse is allowed.
- [ ] **Variants** — Use constraint sets (N-Queens: columns, `r − c`, `r + c`) and in-place mark/restore on grids.
- [ ] **Pitfalls** — Avoid aliasing the path: append a **copy** (`path[:]`) and always undo state on return.
- [ ] **Proof** — Explain pruning (sort, break when `a[i] > remaining`) and how much of the tree it cuts.
- [ ] **Proof** — Recognise overlapping subproblems in a recursion tree and add `@lru_cache`; this is the doorway to Phase D.

### Concept drill

| Question | Answer |
|---|---|
| Why sort before deduping? | Equal elements must be adjacent for the skip rule to work |
| `i > start` in the skip condition — what does it prevent? | Skipping the first occurrence, which would remove the whole branch |
| Permutations: why `used[i-1]` in the dedupe? | It distinguishes "previous equal is still on the path" from "already finished" |
| Combination Sum: why recurse on `i`? | To allow reuse of the same element |
| Word Search: why mutate the board? | O(1) visited marking without a set |
| N-Queens: why `r - c` and `r + c`? | Both are constant along a diagonal |

### Practice ladder

| Tier | Problem | Cue | Target |
|---|---|---|---|
| Medium | Subsets (LC 78) | Include/exclude or loop | 15 min |
| Medium | Subsets II (LC 90) | Sort + skip duplicates at same depth | 20 min |
| Medium | Permutations (LC 46) | Used-set or in-place swap | 20 min |
| Medium | Permutations II (LC 47) | Sort + used-array with duplicate skip | 25 min |
| Medium | Combination Sum (LC 39) | Re-use allowed, subtract from target | 25 min |
| Medium | Combination Sum II (LC 40) | Use-once, sort + dedupe at breadth | 25 min |
| Medium | Combinations (LC 77) | Fixed size k, prune when remaining elements cannot satisfy | 20 min |
| Medium | Letter Combinations of a Phone Number (LC 17) | Digit-to-letters mapping DFS | 15 min |
| Medium | Generate Parentheses (LC 22) | Count open < n and close < open · prune on close > open | 20 min |
| Medium | Word Search (LC 79) | Grid DFS + in-place visited marking | 30 min |
| Hard | N-Queens (LC 51) | Three conflict sets: col, diag1, diag2 | 35 min |
| Hard | Palindrome Partitioning (LC 131) | Prefix is-palindrome check + recurse | 30 min |

### What interviewers probe

- Why is the time complexity of Subsets `O(n · 2^n)` rather than `O(2^n)` (copying each subset of average length `n/2`)?
- In Permutations II, why does `not used[i-1]` prune earlier than `used[i-1]`, even though both avoid duplicate results?
- In Combination Sum, how does sorting and breaking early when `candidates[i] > remaining` change practical runtime?
- What is the exact boundary between backtracking (enumerate all valid outputs) and DP (count or optimise over overlapping subproblems)?

> **Gate B7.** The template reproduced from memory. Subsets II and Permutations II both correct with duplicates on the first run. Every solution states an output-sensitive complexity (e.g. `O(n · 2^n)`) rather than "exponential".

---

## Phase B review day · Day 45

| Block | Activity |
|---|---|
| 1 · Blank page | Write from memory: iterative inorder, reverse linked list, monotonic stack template, heap top-k, backtracking template, DSU-free Floyd cycle detection. |
| 2 · Ledger replay | Every `open` row from B1–B7. |
| 3 · Checkpoint 2 | 120 minutes, 3 problems (1 medium + 2 medium/hard across linked lists, stacks, heaps, trees) + iterative inorder from memory. |
| 4 · Explain out loud | "When do you use a heap versus sorting?" and "why is a monotonic stack O(n)?" |

**Phase B gate:**

- [ ] ≥ 61 of the ~87 Phase B problems attempted, ≥ 35 at T2 or better.
- [ ] All four tree traversals iterative and recursive, from memory.
- [ ] Checkpoint 2 passed (Day 45).
- [ ] Ledger rows for this phase all have re-solve dates (D+2, D+7, D+21) scheduled.
