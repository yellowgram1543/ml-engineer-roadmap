def coin_change_combinations(coins: list[int], amount: int) -> int:
    dp = [0] * (amount + 1)
    dp[0] = 1
    for c in coins:                     # coins outer -> combinations
        for a in range(c, amount + 1):  # forwards: unlimited reuse
            dp[a] += dp[a - c]
    return dp[amount]


def coin_change_permutations(coins: list[int], amount: int) -> int:
    dp = [0] * (amount + 1)
    dp[0] = 1
    for a in range(1, amount + 1):      # amount outer -> permutations
        for c in coins:
            if a >= c:
                dp[a] += dp[a - c]
    return dp[amount]


if __name__ == '__main__':
    assert coin_change_combinations([1, 2, 5], 5) == 4
    assert coin_change_permutations([1, 2, 3], 4) == 7
    assert coin_change_combinations([2], 3) == 0
