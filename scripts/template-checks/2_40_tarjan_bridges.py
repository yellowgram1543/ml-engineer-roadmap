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


if __name__ == '__main__':
    bridges, arts = find_bridges_and_articulation(4, [(0, 1), (1, 2), (2, 0), (1, 3)])
    assert bridges == [(1, 3)]
    assert arts == [1]
    b2, a2 = find_bridges_and_articulation(3, [(0, 1), (1, 2)])
    assert b2 == [(0, 1), (1, 2)] and a2 == [1]
