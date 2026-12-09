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


if __name__ == '__main__':
    g = [[(1, 1), (2, 0)], [(3, 0)], [(3, 1)], []]
    assert zero_one_bfs(4, g, 0) == [0, 1, 0, 1]
    g2 = [[(1, 0)], [(2, 0)], [(3, 1)], []]
    assert zero_one_bfs(4, g2, 0) == [0, 0, 0, 1]
