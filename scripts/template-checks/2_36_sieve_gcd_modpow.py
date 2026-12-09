def gcd(a: int, b: int) -> int:
    while b:
        a, b = b, a % b
    return a


def sieve(n: int) -> list[int]:
    if n < 2:
        return []
    is_prime = bytearray(b'\x01') * (n + 1)
    is_prime[0] = is_prime[1] = 0
    p = 2
    while p * p <= n:
        if is_prime[p]:
            is_prime[p * p : n + 1 : p] = bytearray(len(range(p * p, n + 1, p)))
        p += 1
    return [i for i in range(2, n + 1) if is_prime[i]]


def mod_pow(base: int, exp: int, mod: int) -> int:
    res = 1
    base %= mod
    while exp > 0:
        if exp & 1:
            res = (res * base) % mod
        base = (base * base) % mod
        exp >>= 1
    return res


def mod_inv(a: int, p: int) -> int:
    return mod_pow(a, p - 2, p)  # p prime


if __name__ == '__main__':
    assert gcd(48, 18) == 6
    assert sieve(20) == [2, 3, 5, 7, 11, 13, 17, 19]
    assert mod_pow(2, 10, 1000) == 24
    mod = 10**9 + 7
    assert (7 * mod_inv(7, mod)) % mod == 1
