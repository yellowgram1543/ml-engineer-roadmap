import io


def solve_stream(raw_bytes: bytes) -> str:
    data = raw_bytes.split()
    if not data:
        return ''
    it = iter(data)
    t = int(next(it))
    out = []
    for _ in range(t):
        n = int(next(it))
        total = 0
        for _ in range(n):
            total += int(next(it))
        out.append(str(total))
    return '\n'.join(out) + '\n'


if __name__ == '__main__':
    sample = b'2\n3 10 20 30\n2 -5 12\n'
    assert solve_stream(sample) == '60\n7\n'
    assert solve_stream(b'') == ''
    buf = io.BytesIO(sample)
    assert solve_stream(buf.read()) == '60\n7\n'
