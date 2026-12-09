def lowest_set_bit(x: int) -> int:
    return x & -x


def clear_lowest_set_bit(x: int) -> int:
    return x & (x - 1)


def is_power_of_two(x: int) -> bool:
    return x > 0 and (x & (x - 1)) == 0


def popcount(x: int) -> int:
    cnt = 0
    while x:
        x &= x - 1
        cnt += 1
    return cnt


def add_32bit(a: int, b: int) -> int:
    mask, max_int = 0xFFFFFFFF, 0x7FFFFFFF
    while b != 0:
        a, b = (a ^ b) & mask, ((a & b) << 1) & mask
    return a if a <= max_int else ~(a ^ mask)


if __name__ == '__main__':
    assert lowest_set_bit(12) == 4
    assert clear_lowest_set_bit(12) == 8
    assert is_power_of_two(16) and not is_power_of_two(12) and not is_power_of_two(0)
    assert popcount(0b101101) == 4
    assert add_32bit(-3, 5) == 2 and add_32bit(-4, -6) == -10
