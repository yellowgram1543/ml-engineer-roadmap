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


if __name__ == '__main__':
    assert matrix_chain_min_cost([40, 20, 30, 10, 30]) == 26000
    assert matrix_chain_min_cost([10, 20, 30]) == 6000
    assert matrix_chain_min_cost([10, 20]) == 0
