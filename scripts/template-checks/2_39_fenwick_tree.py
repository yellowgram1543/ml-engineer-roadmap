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


if __name__ == '__main__':
    arr = [1, 3, 5, 7, 9]
    ft = FenwickTree(len(arr))
    for i, v in enumerate(arr):
        ft.add(i, v)
    assert ft.range_sum(1, 3) == 15
    ft.add(2, 5)  # arr[2] becomes 10
    assert ft.range_sum(1, 3) == 20
    assert ft.prefix_sum(0) == 1
