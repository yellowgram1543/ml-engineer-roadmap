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


if __name__ == '__main__':
    res = topo_sort_dfs(4, [(0, 1), (0, 2), (1, 3), (2, 3)])
    assert res.index(0) < res.index(1) < res.index(3)
    assert res.index(0) < res.index(2) < res.index(3)
    assert topo_sort_dfs(2, [(0, 1), (1, 0)]) == []
