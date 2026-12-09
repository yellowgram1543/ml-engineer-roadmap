# BANKS, TEMPLATES AND CHEATSHEETS

**DSA 100-Day Plan · Reference file**

> **How to use this.** Do not read this file end to end. Use it three ways: (1) copy the templates by hand until they are automatic, (2) re-read the pattern table before any interview, (3) check the complexity sheet whenever you are unsure what to claim out loud.

---

## 1 — The 37 pattern cards & recognition triggers

| # | Pattern | Trigger sentence in the question | One-line template | Complexity | Template ref |
|---|---|---|---|---|---|
| 1 | **Binary search (lower bound & answer)** | "minimum capacity/speed such that feasible", "sorted array" | write monotonic predicate, bisect search space | O(n log range) | §2.1 |
| 2 | **Sliding window (variable & fixed)** | "longest/shortest subarray such that…", "at most k distinct" | expand right, shrink left while invalid | O(n) | §2.2 |
| 3 | **Two pointers (opposite ends)** | "sorted array", "find a pair sum", "in place container" | move the pointer that can still improve | O(n) | §2.3 |
| 4 | **Graph BFS (shortest path & unweighted)** | "minimum steps/transformations", "shortest path in maze" | queue + mark visited on enqueue | O(V+E) | §2.4 |
| 5 | **Grid BFS (multi-source & level counting)** | "rotten oranges", "nearest distance to gate", "simultaneous spread" | enqueue all sources at t=0, layer-by-layer expansion | O(R×C) | §2.5 |
| 6 | **Topological sort (Kahn's algorithm)** | "course prerequisites", "build dependency order", "can finish" | compute in-degrees, queue zero in-degree nodes | O(V+E) | §2.6 |
| 7 | **Union-Find / Disjoint Set Union** | "redundant connection", "connected components", "incremental grouping" | path compression + union by size/rank | α(n) ≈ O(1) | §2.7 |
| 8 | **Shortest path (Dijkstra's algorithm)** | "cheapest flight with non-negative weights", "network delay time" | min-heap priority queue, relax edges | O((V+E) log V) | §2.8 |
| 9 | **Monotonic stack / queue** | "next greater/smaller element", "largest rectangle in histogram" | pop while invariant breaks, push element once | O(n) | §2.9 |
| 10 | **Heap / top-k & streaming** | "k largest elements", "streaming median", "merge k sorted lists" | maintain size-k min/max heap or heap of heads | O(n log k) | §2.10 |
| 11 | **Backtracking & state search** | "all combinations/permutations/subsets", "word search on board" | choose candidate, recurse, un-choose (backtrack) | Output-sensitive | §2.11 |
| 12 | **Trie / Prefix tree** | "prefix search", "autocomplete dictionary", "wildcard search" | 26-ary children tree with is_end terminal flag | O(L) | §2.12 |
| 13 | **Tree traversal (iterative inorder/DFS)** | "kth smallest in BST", "flatten binary tree", "validate BST" | push all left children to stack, pop, go right | O(n) | §2.13 |
| 14 | **Tree BFS & level-order traversal** | "level-by-level output", "zigzag traversal", "right side view" | queue + level size snapshot for _ in range(len(q)) | O(n) | §2.14 |
| 15 | **Linked list in-place reversal** | "reverse sublist", "reorder list", "palindrome linked list" | prev, curr, nxt pointer swap with dummy head | O(n) time, O(1) space | §2.15 |
| 16 | **Dummy-node walk & list manipulation** | "remove nth from end", "merge two sorted lists", "partition list" | dummy node at head, advance fast/slow pointers | O(n) time, O(1) space | §2.16 |
| 17 | **Kadane's algorithm (maximum subarray)** | "maximum subarray sum", "contiguous sequence", "circular subarray" | cur = max(x, cur + x); best = max(best, cur) | O(n) time, O(1) space | §2.17 |
| 18 | **Prefix sum + hash map** | "range sum query", "subarray sum equals k", "continuous sum" | precompute cumulative, look up prefix complement in map | O(n) | §2.18 |
| 19 | **Fast & slow pointers (Floyd's cycle)** | "cycle detection", "cycle entry point", "middle of list" | slow moves 1 step, fast moves 2 steps; reset slow to head | O(n) | §2.19 |
| 20 | **Quickselect / Partitioning** | "kth largest/smallest element without sorting entire array" | Hoare or Lomuto partition, recurse only into target half | O(n) avg | §2.20 |
| 21 | **LRU / LFU cache & custom OOD** | "O(1) get and put with capacity eviction", "in-memory cache" | hash map of keys to doubly-linked list nodes with dummy head/tail | O(1) operations | §2.21 |
| 22 | **Dynamic programming (1D & 2D)** | "count ways", "min/max cost", "longest common subsequence", "edit" | table / memoisation: define state in 1 sentence, transition | states × transitions | §2.22 |
| 23 | **Greedy with exchange argument** | "minimum jumps", "gas station start", "maximum meetings/arrows" | pick locally optimal boundary; prove swap never worsens optimum | O(n) or O(n log n) | §2.30 |
| 24 | **Intervals and sweep line** | "merge overlapping intervals", "minimum meeting rooms / platforms" | sort by start (merge) or sort `(t, ±1)` events (sweep line) | O(n log n) | §2.30 |
| 25 | **Bit manipulation** | "single unique number", "count 1 bits", "sum without +" | XOR cancellation, `x & (x-1)` clear lowest bit, `x & -x` isolate | O(n) / O(32) | §2.35 |
| 26 | **Two heaps (streaming median)** | "median from data stream", "sliding window median", "maximize capital (IPO)" | max-heap `low` + min-heap `high`; rebalance `len` gap ≤ 1 | O(log n) / insert | §2.10 |
| 27 | **K-way merge** | "merge k sorted lists", "kth smallest in sorted matrix", "smallest range" | min-heap of `(val, list_id, idx)`; pop min, push next from same list | O(N log k) | §2.10 |
| 28 | **Cyclic sort / index-as-hash** | "values in 1..n", "first missing positive", "find all duplicates in O(1) space" | swap `nums[i]` to index `nums[i]-1` or negate `nums[abs(x)-1]` | O(n) time, O(1) space | §2.18 |
| 29 | **Minimum spanning tree (Kruskal / Prim)** | "min cost to connect all points", "minimum total cable/water cost" | Kruskal: sort edges + DSU; Prim: min-heap growing from seed | O(E log E) | §2.32 |
| 30 | **Shortest-path variants (0-1 BFS, Bellman-Ford, Floyd-Warshall)** | "0/1 edge weights", "negative edges / K stops", "all-pairs small V" | deque (`appendleft` for 0), `V-1` relaxations, or `k`-outer triple loop | O(V+E) / O(VE) / O(V³) | §2.33 |
| 31 | **Knapsack DP (0/1 and unbounded)** | "partition equal subset sum", "target sum", "coin change ways/min" | 1D `dp[W]`: backwards loop for 0/1, forwards loop for unbounded | O(n · W) | §2.25 |
| 32 | **String DP (LCS, edit distance, palindromes)** | "minimum edits to convert s1→s2", "longest palindromic subsequence" | 2D table `dp[i][j]` over prefixes or substrings, rolling 1D row | O(m · n) | §2.27 |
| 33 | **Interval DP** | "burst balloons", "matrix chain multiplication", "min cost to cut stick" | loop by interval `length = 2..n`, split at last-chosen `k` | O(n³) | §2.29 |
| 34 | **Tree DP** | "house robber III", "binary tree cameras", "maximum path sum" | post-order DFS returning a tuple of subtree states, combine at parent | O(n) | §2.24 |
| 35 | **Bitmask DP** | "n ≤ 20", "visit all nodes / assign tasks / cover all skills" | `dp[mask][last]` over subsets; iterate submasks with `(sub-1)&mask` | O(n² · 2ⁿ) | §2.35 |
| 36 | **State-machine DP (stocks)** | "buy and sell stock with cooldown / fee / at most k transactions" | finite states (`hold`, `sold`, `rest`) updated per day in O(1) | O(n) or O(n·k) | §2.22 |
| 37 | **Reservoir sampling and randomised algorithms** | "uniform random node from unknown-length stream", "unbiased shuffle" | keep item `i` with probability `1/i`; Fisher–Yates reverse swap | O(n) time, O(1) space | §2.37 |

**The recognition drill.** Read 20 problem titles only, no statements. For each, name one of the 37 patterns in under 10 seconds. Do this once a week from Day 40.

---

## 2 — Templates to memorise

Write each by hand until you can produce it cold, in under three minutes, with no reference. These are not optional.

### 2.1 Binary search — lower bound

```python
def lower_bound(a, x):
    lo, hi = 0, len(a)          # half-open: answer is in [lo, hi]
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < x:
            lo = mid + 1        # mid cannot be the answer
        else:
            hi = mid            # mid may be the answer
    return lo                   # first index with a[i] >= x, or len(a)
```

**Variant — first true in a monotone predicate:**

```python
def first_true(lo, hi, pred):   # pred(lo-1)=False, pred(hi)=True
    while lo < hi:
        mid = (lo + hi) // 2
        if pred(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
```

### 2.2 Sliding window — variable, longest

```python
def longest_window(s, limit):
    from collections import defaultdict
    count = defaultdict(int)
    left, best = 0, 0
    for right, ch in enumerate(s):
        count[ch] += 1
        while len(count) > limit:              # invalid -> shrink
            count[s[left]] -= 1
            if count[s[left]] == 0:
                del count[s[left]]
            left += 1
        best = max(best, right - left + 1)     # record after restoring validity
    return best
```

**Shortest variant:** record *inside* the `while` loop after each shrink, not after it.

### 2.3 Two pointers — opposite ends

```python
def two_sum_sorted(a, target):
    l, r = 0, len(a) - 1
    while l < r:
        s = a[l] + a[r]
        if s == target:
            return [l, r]
        if s < target:
            l += 1
        else:
            r -= 1
    return []
```

### 2.4 BFS — graph

```python
from collections import deque

def bfs(graph, start):
    q = deque([start])
    dist = {start: 0}
    while q:
        u = q.popleft()
        for v in graph[u]:
            if v not in dist:          # mark on ENQUEUE
                dist[v] = dist[u] + 1
                q.append(v)
    return dist
```

### 2.5 BFS — grid, multi-source, level counting

```python
def bfs_grid(grid, sources):
    m, n = len(grid), len(grid[0])
    q = deque()
    for r, c in sources:
        grid[r][c] = 0                 # mark visited in place
        q.append((r, c))
    steps = 0
    while q:
        for _ in range(len(q)):        # one level
            r, c = q.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 1:
                    grid[nr][nc] = 0
                    q.append((nr, nc))
        steps += 1
    return steps
```

### 2.6 Topological sort — Kahn's

```python
from collections import deque

def topo(n, edges):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else []      # empty list = cycle
```

### 2.7 Union-find

```python
class DSU:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n
        self.count = n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]   # path halving
            x = self.parent[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        self.count -= 1
        return True
```

### 2.8 Dijkstra

```python
import heapq

def dijkstra(graph, src):
    dist = {src: 0}
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist.get(u, float("inf")):
            continue                       # stale entry
        for v, w in graph[u]:
            nd = d + w
            if nd < dist.get(v, float("inf")):
                dist[v] = nd
                heapq.heappush(pq, (nd, v))
    return dist
```

### 2.9 Monotonic stack — next greater

```python
def next_greater(a):
    res = [-1] * len(a)
    st = []                                # indices, decreasing values
    for i, x in enumerate(a):
        while st and a[st[-1]] < x:
            res[st.pop()] = x
        st.append(i)
    return res
```

### 2.10 Heap — top-k

```python
import heapq

def top_k_largest(nums, k):
    h = []
    for x in nums:
        heapq.heappush(h, x)
        if len(h) > k:
            heapq.heappop(h)               # min-heap of size k
    return h                               # h[0] is the k-th largest
```

### 2.11 Backtracking

```python
def backtrack(start, path):
    if is_complete(path):
        results.append(path[:])            # copy, never the reference
        return
    for i in range(start, n):
        if should_skip(i):
            continue
        path.append(a[i])
        backtrack(i if reuse_allowed else i + 1, path)
        path.pop()
```

### 2.12 Trie

```python
class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["#"] = True                   # end marker

    def search(self, word):
        node = self.root
        for ch in word:
            if ch not in node:
                return False
            node = node[ch]
        return "#" in node

    def starts_with(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node:
                return False
            node = node[ch]
        return True
```

### 2.13 Tree traversal — iterative inorder

```python
def inorder(root):
    res, stack, cur = [], [], root
    while cur or stack:
        while cur:
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()
        res.append(cur.val)
        cur = cur.right
    return res
```

### 2.14 Tree traversal — level order

```python
def level_order(root):
    if not root:
        return []
    out, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        out.append(level)
    return out
```

### 2.15 Reverse a linked list

```python
def reverse(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next        # save BEFORE rewiring
        cur.next = prev
        prev, cur = cur, nxt
    return prev
```

### 2.16 Dummy-node walk

```python
dummy = ListNode(0)
tail = dummy
while head:
    tail.next = head
    tail = tail.next
    head = head.next
tail.next = None              # always terminate explicitly
return dummy.next
```

### 2.17 Kadane's algorithm — maximum subarray

```python
def max_subarray(nums):
    max_so_far = cur_sum = nums[0]
    for x in nums[1:]:
        cur_sum = max(x, cur_sum + x)      # extend or restart
        max_so_far = max(max_so_far, cur_sum)
    return max_so_far
```

**Variant — return subarray boundaries [start, end]:**

```python
def max_subarray_indices(nums):
    max_so_far = cur_sum = nums[0]
    start = end = cur_start = 0
    for i, x in enumerate(nums[1:], 1):
        if x > cur_sum + x:
            cur_sum = x
            cur_start = i
        else:
            cur_sum += x
        if cur_sum > max_so_far:
            max_so_far = cur_sum
            start, end = cur_start, i
    return max_so_far, start, end
```

### 2.18 Prefix sum + hash map — subarray sum equals k

```python
def subarray_sum(nums, k):
    count = {0: 1}                         # base: empty prefix has sum 0
    cur_sum = 0
    ans = 0
    for x in nums:
        cur_sum += x
        ans += count.get(cur_sum - k, 0)   # how many prefixes sum to (cur_sum - k)
        count[cur_sum] = count.get(cur_sum, 0) + 1
    return ans
```

**Variant — longest subarray with sum k (store earliest index):**

```python
def longest_subarray_sum(nums, k):
    earliest = {0: -1}
    cur_sum = 0
    max_len = 0
    for i, x in enumerate(nums):
        cur_sum += x
        if (cur_sum - k) in earliest:
            max_len = max(max_len, i - earliest[cur_sum - k])
        if cur_sum not in earliest:        # only record first occurrence
            earliest[cur_sum] = i
    return max_len
```

### 2.19 Fast & slow pointers — Floyd's cycle detection

```python
def detect_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:                   # cycle detected
            # find cycle entry
            entry = head
            while entry != slow:
                entry = entry.next
                slow = slow.next
            return entry
    return None                            # no cycle
```

### 2.20 Quickselect — kth largest element in O(n) average

```python
import random

def find_kth_largest(nums, k):
    target = len(nums) - k                 # kth largest = target-th index sorted

    def select(l, r):
        pivot_idx = random.randint(l, r)
        nums[pivot_idx], nums[r] = nums[r], nums[pivot_idx]
        pivot = nums[r]
        p = l
        for i in range(l, r):
            if nums[i] <= pivot:
                nums[p], nums[i] = nums[i], nums[p]
                p += 1
        nums[p], nums[r] = nums[r], nums[p]
        if p == target:
            return nums[p]
        elif p < target:
            return select(p + 1, r)
        else:
            return select(l, p - 1)

    return select(0, len(nums) - 1)
```

### 2.21 LRU Cache — O(1) get & put

```python
class Node:
    def __init__(self, key=0, val=0):
        self.key, self.val = key, val
        self.prev = self.next = None

class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.cache = {}                    # key -> Node
        self.head, self.tail = Node(), Node()
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_front(self, node):
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        node = self.cache[key]
        self._remove(node)
        self._add_front(node)              # mark most recently used
        return node.val

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self._remove(self.cache[key])
        node = Node(key, value)
        self.cache[key] = node
        self._add_front(node)
        if len(self.cache) > self.cap:
            lru = self.tail.prev           # evict least recently used
            self._remove(lru)
            del self.cache[lru.key]
```

### 2.22 2D Dynamic programming — Longest Common Subsequence

```python
def lcs(text1, text2):
    m, n = len(text1), len(text2)
    # Space-optimized 1D rolling array: O(min(m, n)) space
    if m < n:
        text1, text2 = text2, text1
        m, n = n, m
    dp = [0] * (n + 1)
    for i in range(1, m + 1):
        prev = 0                           # represents dp[i-1][j-1]
        for j in range(1, n + 1):
            temp = dp[j]
            if text1[i - 1] == text2[j - 1]:
                dp[j] = prev + 1
            else:
                dp[j] = max(dp[j], dp[j - 1])
            prev = temp
    return dp[n]
```

### 2.23 Binary search on the answer (monotonic predicate)

```python
def min_feasible(lo: int, hi: int, feasible) -> int:
    while lo < hi:
        mid = (lo + hi) // 2
        if feasible(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
```

### 2.24 Memoised DFS with `@lru_cache`

```python
from functools import lru_cache
import sys

def count_grid_paths(m: int, n: int) -> int:
    sys.setrecursionlimit(max(sys.getrecursionlimit(), m + n + 100))

    @lru_cache(None)
    def dfs(r: int, c: int) -> int:
        if r == m - 1 and c == n - 1:
            return 1
        if r >= m or c >= n:
            return 0
        return dfs(r + 1, c) + dfs(r, c + 1)

    return dfs(0, 0)
```

### 2.25 0/1 knapsack, 1-D, backwards loop

```python
def knapsack_01(weights: list[int], values: list[int], capacity: int) -> int:
    dp = [0] * (capacity + 1)
    for w, v in zip(weights, values):
        for cap in range(capacity, w - 1, -1):  # backwards: use each item at most once
            if dp[cap - w] + v > dp[cap]:
                dp[cap] = dp[cap - w] + v
    return dp[capacity]
```

### 2.26 Unbounded knapsack / coin change (combinations and permutations variants)

**Variant — combinations (coins outer loop):**

```python
def coin_change_combinations(coins: list[int], amount: int) -> int:
    dp = [0] * (amount + 1)
    dp[0] = 1
    for c in coins:                     # coins outer -> combinations
        for a in range(c, amount + 1):  # forwards: unlimited reuse
            dp[a] += dp[a - c]
    return dp[amount]
```

**Variant — permutations (amount outer loop):**

```python
def coin_change_permutations(coins: list[int], amount: int) -> int:
    dp = [0] * (amount + 1)
    dp[0] = 1
    for a in range(1, amount + 1):      # amount outer -> permutations
        for c in coins:
            if a >= c:
                dp[a] += dp[a - c]
    return dp[amount]
```

### 2.27 Edit distance

```python
def edit_distance(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)
    dp = list(range(n + 1))
    for i in range(1, m + 1):
        prev_diag = dp[0]
        dp[0] = i
        for j in range(1, n + 1):
            temp = dp[j]
            if word1[i - 1] == word2[j - 1]:
                dp[j] = prev_diag
            else:
                dp[j] = 1 + min(dp[j], dp[j - 1], prev_diag)
            prev_diag = temp
    return dp[n]
```

### 2.28 LIS in O(n log n)

```python
from bisect import bisect_left

def lis_length(nums: list[int]) -> int:
    tails: list[int] = []
    for x in nums:
        idx = bisect_left(tails, x)
        if idx == len(tails):
            tails.append(x)
        else:
            tails[idx] = x
    return len(tails)
```

### 2.29 Interval DP skeleton

```python
def matrix_chain_min_cost(dims: list[int]) -> int:
    n = len(dims) - 1
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            dp[i][j] = min(
                dp[i][k] + dp[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1]
                for k in range(i, j)
            )
    return dp[0][n - 1] if n > 0 else 0
```

### 2.30 Interval merge and sweep line (min meeting rooms)

**Variant — merge overlapping intervals:**

```python
def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda x: x[0])
    merged: list[list[int]] = []
    for s, e in intervals:
        if not merged or s > merged[-1][1]:
            merged.append([s, e])
        else:
            merged[-1][1] = max(merged[-1][1], e)
    return merged
```

**Variant — sweep line (minimum meeting rooms):**

```python
def min_meeting_rooms(intervals: list[list[int]]) -> int:
    events = []
    for s, e in intervals:
        events.append((s, 1))
        events.append((e, -1))
    events.sort()  # ties: -1 (end) processed before +1 (start)
    cur = best = 0
    for _, delta in events:
        cur += delta
        if cur > best:
            best = cur
    return best
```

### 2.31 Topological sort by DFS with three colours (cycle detection)

```python
def topo_sort_dfs(n: int, edges: list[tuple[int, int]]) -> list[int]:
    adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
    colour = [0] * n  # 0 = unvisited, 1 = visiting (in stack), 2 = done
    order: list[int] = []

    def dfs(u: int) -> bool:
        colour[u] = 1
        for v in adj[u]:
            if colour[v] == 1:
                return False  # back-edge -> cycle
            if colour[v] == 0 and not dfs(v):
                return False
        colour[u] = 2
        order.append(u)
        return True

    for i in range(n):
        if colour[i] == 0 and not dfs(i):
            return []
    order.reverse()
    return order
```

### 2.32 Kruskal with DSU

```python
def kruskal_mst(n: int, edges: list[tuple[int, int, int]]) -> int:
    parent = list(range(n))
    size = [1] * n

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a: int, b: int) -> bool:
        ra, rb = find(a), find(b)
        if ra == rb:
            return False
        if size[ra] < size[rb]:
            ra, rb = rb, ra
        parent[rb] = ra
        size[ra] += size[rb]
        return True

    total = used = 0
    for w, u, v in sorted(edges):
        if union(u, v):
            total += w
            used += 1
            if used == n - 1:
                break
    return total if used == n - 1 else -1
```

### 2.33 Bellman-Ford with negative-cycle check

```python
def bellman_ford(n: int, edges: list[tuple[int, int, int]], src: int):
    inf = float('inf')
    dist = [inf] * n
    dist[src] = 0
    for _ in range(n - 1):
        updated = False
        for u, v, w in edges:
            if dist[u] != inf and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                updated = True
        if not updated:
            break
    for u, v, w in edges:
        if dist[u] != inf and dist[u] + w < dist[v]:
            return None  # negative cycle reachable from src
    return dist
```

### 2.34 0-1 BFS with a deque

```python
from collections import deque

def zero_one_bfs(n: int, adj: list[list[tuple[int, int]]], src: int) -> list[int]:
    inf = 10**18
    dist = [inf] * n
    dist[src] = 0
    dq = deque([src])
    while dq:
        u = dq.popleft()
        for v, w in adj[u]:  # w in {0, 1}
            nd = dist[u] + w
            if nd < dist[v]:
                dist[v] = nd
                if w == 0:
                    dq.appendleft(v)
                else:
                    dq.append(v)
    return dist
```

### 2.35 Bit tricks block

```python
def lowest_set_bit(x: int) -> int:
    return x & -x

def clear_lowest_set_bit(x: int) -> int:
    return x & (x - 1)

def is_power_of_two(x: int) -> bool:
    return x > 0 and (x & (x - 1)) == 0

def popcount(x: int) -> int:
    cnt = 0
    while x:
        x &= x - 1
        cnt += 1
    return cnt

def add_32bit(a: int, b: int) -> int:
    mask, max_int = 0xFFFFFFFF, 0x7FFFFFFF
    while b != 0:
        a, b = (a ^ b) & mask, ((a & b) << 1) & mask
    return a if a <= max_int else ~(a ^ mask)
```

### 2.36 Sieve, GCD and fast power mod

```python
def gcd(a: int, b: int) -> int:
    while b:
        a, b = b, a % b
    return a

def sieve(n: int) -> list[int]:
    if n < 2:
        return []
    is_prime = bytearray(b'\x01') * (n + 1)
    is_prime[0] = is_prime[1] = 0
    p = 2
    while p * p <= n:
        if is_prime[p]:
            is_prime[p * p : n + 1 : p] = bytearray(len(range(p * p, n + 1, p)))
        p += 1
    return [i for i in range(2, n + 1) if is_prime[i]]

def mod_pow(base: int, exp: int, mod: int) -> int:
    res = 1
    base %= mod
    while exp > 0:
        if exp & 1:
            res = (res * base) % mod
        base = (base * base) % mod
        exp >>= 1
    return res

def mod_inv(a: int, p: int) -> int:
    return mod_pow(a, p - 2, p)  # p prime
```

### 2.37 Reservoir sampling and Fisher–Yates

```python
import random

def reservoir_sample(stream, rng=random):
    chosen = None
    for i, item in enumerate(stream, 1):
        if rng.randrange(i) == 0:  # keep with probability 1/i
            chosen = item
    return chosen

def fisher_yates_shuffle(nums: list[int], rng=random) -> list[int]:
    a = nums[:]
    for i in range(len(a) - 1, 0, -1):
        j = rng.randrange(i + 1)
        a[i], a[j] = a[j], a[i]
    return a
```

### 2.38 Fast stdin reader for online tests (multiple test cases)

```python
import sys

def solve_stream(raw_bytes: bytes) -> str:
    data = raw_bytes.split()
    if not data:
        return ''
    it = iter(data)
    t = int(next(it))
    out = []
    for _ in range(t):
        n = int(next(it))
        total = 0
        for _ in range(n):
            total += int(next(it))
        out.append(str(total))
    return '\n'.join(out) + '\n'

# Entry point on OA platforms:
# sys.stdout.write(solve_stream(sys.stdin.buffer.read()))
```

### 2.39 Fenwick tree (optional, OA extra)

```python
class FenwickTree:
    def __init__(self, n: int):
        self.n = n
        self.bit = [0] * (n + 1)  # 1-indexed

    def add(self, idx: int, delta: int) -> None:
        i = idx + 1
        while i <= self.n:
            self.bit[i] += delta
            i += i & -i

    def prefix_sum(self, idx: int) -> int:
        s, i = 0, idx + 1
        while i > 0:
            s += self.bit[i]
            i -= i & -i
        return s

    def range_sum(self, left: int, right: int) -> int:
        return self.prefix_sum(right) - (self.prefix_sum(left - 1) if left > 0 else 0)
```

### 2.40 Tarjan bridges and articulation points (optional, OA extra)

```python
def find_bridges_and_articulation(n: int, edges: list[tuple[int, int]]):
    adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    disc = [-1] * n
    low = [0] * n
    timer = [0]
    bridges: list[tuple[int, int]] = []
    art_points: set[int] = set()

    def dfs(u: int, parent: int) -> None:
        disc[u] = low[u] = timer[0]
        timer[0] += 1
        children = 0
        for v in adj[u]:
            if v == parent:
                continue
            if disc[v] == -1:
                children += 1
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]:
                    bridges.append((min(u, v), max(u, v)))
                if parent != -1 and low[v] >= disc[u]:
                    art_points.add(u)
            else:
                low[u] = min(low[u], disc[v])
        if parent == -1 and children > 1:
            art_points.add(u)

    for i in range(n):
        if disc[i] == -1:
            dfs(i, -1)
    return sorted(bridges), sorted(art_points)
```

---

## 3 — Complexity reference

### 3.1 Data structure operations

| Structure | Access | Search | Insert | Delete | Notes |
|---|---|---|---|---|---|
| Array (list) | O(1) | O(n) | O(n) mid, O(1) end amortised | O(n) | contiguous, cache-friendly |
| Hash map / set | — | O(1) avg, O(n) worst | O(1) avg | O(1) avg | unordered |
| Linked list | O(n) | O(n) | O(1) at a known node | O(1) at a known node | no random access |
| Stack / queue | O(1) top | O(n) | O(1) | O(1) | LIFO / FIFO |
| Heap | O(1) min | O(n) | O(log n) | O(log n) | `heapify` O(n) |
| Balanced BST | O(log n) | O(log n) | O(log n) | O(log n) | ordered ops |
| Trie | O(L) | O(L) | O(L) | O(L) | L = key length |
| Union-find | — | α(n) | α(n) | — | near-constant |

### 3.2 Algorithms

| Algorithm | Time | Space | When |
|---|---|---|---|
| Merge sort | O(n log n) | O(n) | stable sort needed, linked lists |
| Quicksort | O(n log n) avg, O(n²) worst | O(log n) | in-place, cache-friendly |
| Quickselect | O(n) avg, O(n²) worst | O(1) | kth element, array disposable |
| Counting sort | O(n + k) | O(k) | bounded integer keys |
| Binary search | O(log n) | O(1) | sorted input, or monotone predicate |
| BFS / DFS | O(V + E) | O(V) | traversal, connectivity, shortest-unweighted |
| Dijkstra | O((V+E) log V) | O(V) | non-negative weights |
| Bellman-Ford | O(V·E) | O(V) | negative weights |
| Floyd-Warshall | O(V³) | O(V²) | all pairs, small V |
| Topological sort | O(V + E) | O(V) | DAG ordering |
| Kruskal | O(E log E) | O(V) | sparse MST |
| Prim | O(E log V) | O(V) | dense MST |
| Subset enumeration | O(2ⁿ · n) | O(n) | n ≤ 20 |
| DP (general) | states × transitions | states | overlapping subproblems |

### 3.3 Input sizes that dictate the target complexity

| n | Acceptable complexity | Typical approach |
|---|---|---|
| ≤ 10 | O(n!), O(2ⁿ) | brute force, permutations |
| ≤ 20 | O(2ⁿ · n) | bitmask DP |
| ≤ 100 | O(n³) | Floyd-Warshall, interval DP |
| ≤ 1,000 | O(n²) | 2D DP, pairwise |
| ≤ 10⁵ | O(n log n) | sort, heap, binary search |
| ≤ 10⁶ | O(n) or O(n log n) tight | one pass, hashing |
| ≥ 10⁷ | O(n) with a small constant | streaming, array-only |

**Use this in interviews.** When you hear the constraints, say the target complexity out loud before you design. It is one of the highest-signal sentences a candidate can produce.

### 3.4 Recursion and the master theorem

For divide-and-conquer recurrences of the form $T(n) = a\,T(n/b) + f(n)$ with $a \ge 1, b > 1$, let $c_{\text{crit}} = \log_b a$:

| Case | Condition | Solution | Classic example |
|---|---|---|---|
| **Case 1 (leaf-heavy)** | $f(n) = O(n^{c_{\text{crit}} - \epsilon})$ | $T(n) = \Theta(n^{\log_b a})$ | Strassen matrix multiply: $T(n) = 7T(n/2) + O(n^2) \Rightarrow \Theta(n^{\log_2 7})$ |
| **Case 2 (balanced)** | $f(n) = \Theta(n^{c_{\text{crit}}} \log^k n)$ | $T(n) = \Theta(n^{\log_b a} \log^{k+1} n)$ | Binary search $T(n) = T(n/2) + O(1) \Rightarrow \Theta(\log n)$; Merge sort $T(n) = 2T(n/2) + O(n) \Rightarrow \Theta(n \log n)$ |
| **Case 3 (root-heavy)** | $f(n) = \Omega(n^{c_{\text{crit}} + \epsilon})$ and regularity $a\,f(n/b) \le c\,f(n)$ | $T(n) = \Theta(f(n))$ | Quickselect average $T(n) = T(n/2) + O(n) \Rightarrow \Theta(n)$ |

- **Recursion-tree method (when Master Theorem does not apply):** draw levels, sum work per level, and multiply by depth. For Fibonacci $T(n) = T(n-1) + T(n-2) + O(1)$, branching factor $\approx \phi \approx 1.618$ and depth $n$ gives $\Theta(\phi^n) = O(2^n)$; memoisation collapses unique states to $O(n)$.
- **Space complexity of recursion:** $\text{max recursion depth} \times \text{frame size}$ (e.g. $O(h)$ for tree DFS, $O(n)$ on a skewed tree or if you slice `arr[mid:]` inside each call — pass indices instead).
- **Amortised analysis in one line each:**
  - **Dynamic array (`list.append`):** doubling capacity copies $n$ elements once every $n$ appends, so total cost is $O(n)$ → $O(1)$ amortised.
  - **Monotonic stack / deque:** every index is pushed at most once and popped at most once → $2n$ operations total → $O(n)$.
  - **DSU (path compression + union by size):** $m$ operations on $n$ elements take $O(m\,\alpha(n))$, where $\alpha(n) \le 4$ for all practical $n$.

---

## 4 — Python gotchas at interview speed

| Gotcha | Consequence | Fix |
|---|---|---|
| `list.pop(0)` | O(n) | `deque.popleft()` |
| `x in list` | O(n) | use a set |
| `s += c` in a loop | O(n²) | list + `''.join` |
| `-7 // 2 == -4` | wrong index arithmetic | be explicit with `int()` or `//` on absolutes |
| `-7 % 2 == 1` | surprises in hashing | Python's mod is non-negative |
| mutable default `def f(a=[])` | state leaks between calls | `None` sentinel |
| `b = a` | aliasing, not a copy | `a[:]`, `a.copy()`, `copy.deepcopy` |
| `[[0]*n]*m` | all rows are the same object | `[[0]*n for _ in range(m)]` |
| recursion depth 1000 | `RecursionError` on deep graphs | iterative, or `sys.setrecursionlimit` |
| `heapq` is a min-heap | no max-heap | negate the values |
| tuple comparison with dict inside | `TypeError` | add an index tiebreaker |
| `int` is unbounded | no overflow, but also no overflow warning | say it aloud |
| `sort` is stable, `sorted` returns new | mutating assumption | pick one |
| `//` on floats | returns a float | use `int()` when you need an int |
| `set` of lists | unhashable | tuples |
| comparing `None` with `==` | works but is wrong style | `is None` |
| `dict` insertion order | guaranteed since 3.7 | safe to rely on |
| `input()` in loops on OAs | TLE on $N \ge 10^5$ lines due to flush/overhead | use `sys.stdin.readline` or `sys.stdin.buffer.read().split()` |
| `[[0]*n]*m` 2D grid aliasing | mutating `grid[0][0]` mutates every row | always use `[[0] * n for _ in range(m)]` |
| recursion limit on OA judges | `RecursionError` on trees/graphs of depth $10^5$ | `sys.setrecursionlimit(300_000)` or write iterative DFS/BFS |

### Switching language

| Python | C++ | Java |
|---|---|---|
| `list` | `vector<int>` | `ArrayList<Integer>` |
| `dict` | `unordered_map` | `HashMap` |
| `set` | `unordered_set` | `HashSet` |
| `heapq` (min) | `priority_queue` (max, use `greater<>`) | `PriorityQueue` (min by default) |
| `deque` | `deque` | `ArrayDeque` |
| `bisect` | `lower_bound` / `upper_bound` | `Arrays.binarySearch`, or hand-roll |
| sorted container | `set` / `map` (ordered) | `TreeMap` / `TreeSet` |
| `Counter` | `map<int,int>` | `HashMap` + `merge` |

---

## 5 — The ten ways people fail this plan

| # | Failure | Signal | Fix |
|---|---|---|---|
| 1 | **Watching solutions instead of writing them** | High problem count, low T-level | Enforce the one-written-attempt rule |
| 2 | **Skipping the ledger** | Repeating the same pattern failure | Log every unsolved problem, schedule D+2, D+7 and D+21 |
| 3 | **No timing** | Comfortable at 60 min/problem | Hard stop at 25 for mediums |
| 4 | **Learning patterns on mock days** | Mocks feel like study sessions | Mocks test only owned material |
| 5 | **Skipping graphs or DP** | Plan stalls at Day 60 | Both are mandatory; they are the differentiators |
| 6 | **Reading easy problems as "done"** | 200 easy, 0 hard | Ratio should be roughly 30% easy, 60% medium, 10% hard |
| 7 | **Silent coding** | Good solutions, poor scores | Narrate or record every set from Day 83 |
| 8 | **Skipping behavioural prep** | Strong loop, rejected on "culture fit" | Six STAR stories by Day 90 |
| 9 | **Applying before checkpoint 5** | Rejections from reachable companies | Graduate first, then apply |
| 10 | **Stopping after Day 100** | Skills decay in three weeks | 30 minutes/day maintenance |

---

## 6 — Progress tracker

Copy this into a sheet. Update daily.

### 6.1 Phase tracker

| Phase | Days | Blocks done | Problems attempted | At T2+ | Checkpoint | Date |
|---|---|---|---|---|---|---|
| A | 1–24 | ☐ 8/8 | /83 | /33 | ☐ D24 | |
| B | 25–45 | ☐ 7/7 | /87 | /35 | ☐ D45 | |
| C | 46–62 | ☐ 6/6 (C1–C6) | /66 | /26 | ☐ D62 | |
| D | 63–82 | ☐ 7/7 | /85 | /34 | ☐ D82 | |
| E | 83–100 | ☐ 4/4 | /34 | — | ☐ D100 | |

### 6.2 Weakness ledger

| Date | Problem | Pattern | What broke | D+2 | D+7 | D+21 | Status |
|---|---|---|---|---|---|---|---|
| | | | | ☐ | ☐ | ☐ | open |

### 6.3 Mock scores

| Date | Mock | Clarify | Approach | Code | Narrate | Test | Complexity | Recover | Total /35 |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |

### 6.4 Readiness checklist — do not apply until all are true

- [ ] All five checkpoints passed.
- [ ] ≥ 120 problems at T3 (solved in 25 minutes, narrated, complexity stated).
- [ ] Six patterns you can teach on a whiteboard with no notes.
- [ ] Ledger has fewer than five `open` rows.
- [ ] Six STAR stories rehearsed to 90 seconds each.
- [ ] Four mocks scored with every dimension ≥ 3.
- [ ] Final simulated loop scored ≥ 14/20 with no round below 3.
- [ ] For applied scientist: all five specialist rounds practised (Part 06).
- [ ] Two questions prepared to ask each interviewer.
- [ ] One-page weakness report written.
- [ ] Two consecutive simulated OAs passed (Part 08 §1).
- [ ] Aptitude mocks at ≥ 75% (Part 08 §2), if targeting campus drives.
- [ ] HLD primer gate passed (Part 08 §5), if targeting SDE roles.
