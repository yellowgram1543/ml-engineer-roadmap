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


if __name__ == '__main__':
    assert bellman_ford(3, [(0, 1, 4), (0, 2, 5), (1, 2, -2)], 0) == [0, 4, 2]
    assert bellman_ford(3, [(0, 1, 1), (1, 2, -2), (2, 0, 0)], 0) is None
    assert bellman_ford(2, [], 0) == [0, float('inf')]
