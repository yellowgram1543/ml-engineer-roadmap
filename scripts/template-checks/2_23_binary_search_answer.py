def min_feasible(lo: int, hi: int, feasible) -> int:
    while lo < hi:
        mid = (lo + hi) // 2
        if feasible(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo


if __name__ == '__main__':
    piles = [3, 6, 7, 11]
    h = 8
    can_eat = lambda k: sum((p + k - 1) // k for p in piles) <= h
    assert min_feasible(1, max(piles), can_eat) == 4
    assert min_feasible(1, 100, lambda x: x * x >= 50) == 8
    assert min_feasible(0, 10, lambda x: x >= 0) == 0
