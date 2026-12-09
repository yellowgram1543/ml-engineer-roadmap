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


if __name__ == '__main__':
    rng = random.Random(42)
    counts = {x: 0 for x in range(5)}
    for _ in range(5000):
        counts[reservoir_sample(range(5), rng)] += 1
    assert all(800 < c < 1200 for c in counts.values())
    shuffled = fisher_yates_shuffle([1, 2, 3, 4, 5], rng)
    assert sorted(shuffled) == [1, 2, 3, 4, 5]
