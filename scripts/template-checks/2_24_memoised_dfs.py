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


if __name__ == '__main__':
    assert count_grid_paths(3, 7) == 28
    assert count_grid_paths(1, 1) == 1
    assert count_grid_paths(3, 2) == 3
