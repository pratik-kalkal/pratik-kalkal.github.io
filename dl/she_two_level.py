"""Switching angles for selective harmonic elimination in a two-level inverter.

The phase voltage has quarter-wave symmetry. Its harmonic n, relative to Vdc/2, is
    Vn = s * 4/(n*pi) * (1 - 2*cos(n*a1) + 2*cos(n*a2) - ...),  s = +1 for an even
number of angles and -1 for an odd number.
A negative index gives a second family of solutions: swap the upper and lower gates.

Run:  python she_two_level.py
Needs numpy. Free to use, no warranty. From pratikkalkal.fyi
See P. Kalkal and A. V. Ravi Teja, IEEE JESTPE, 2024, doi 10.1109/JESTPE.2023.3342125
"""
import numpy as np


def voltage(angles_deg, n):
    """Harmonic n of the phase voltage, relative to Vdc/2."""
    a = np.radians(np.asarray(angles_deg, float))
    sign = np.where(np.arange(a.size) % 2, -1.0, 1.0)
    s = -1.0 if a.size % 2 else 1.0
    return s * 4 / (n * np.pi) * (1 - 2 * np.sum(sign * np.cos(n * a)))


def solve(index, count, starts=3000, seed=1):
    """All angle sets found for a three-phase inverter (triplen orders are ignored)."""
    orders = [n for n in range(5, 200, 2) if n % 3][: count - 1]
    ns = np.array([1] + orders)
    sign = np.where(np.arange(count) % 2, -1.0, 1.0)
    s = -1.0 if count % 2 else 1.0
    target = np.r_[(1 - s * np.pi / 4 * index) / 2, np.full(count - 1, 0.5)]
    rng, found = np.random.default_rng(seed), []

    def residual(a):
        return np.cos(np.outer(ns, a)) @ sign - target

    for _ in range(starts):
        a = np.sort(rng.uniform(0, np.pi / 2, count))
        r = residual(a)
        for _ in range(40):
            if np.linalg.norm(r) < 1e-12:
                break
            jac = -np.sin(np.outer(ns, a)) * ns[:, None] * sign
            try:
                step = np.linalg.solve(jac, -r)
            except np.linalg.LinAlgError:
                break
            h = 1.0
            while h > 1e-3 and np.linalg.norm(residual(a + h * step)) >= np.linalg.norm(r):
                h /= 2
            if h <= 1e-3:
                break
            a = a + h * step
            r = residual(a)
        good = np.linalg.norm(r) < 1e-9 and a[0] > 0 and a[-1] < np.pi / 2 and np.all(np.diff(a) > 0)
        if good and not any(np.allclose(a, b, atol=1e-6) for b in found):
            found.append(a)
    return orders, [np.degrees(a) for a in found]


if __name__ == "__main__":
    for index in (0.85, -0.85):
        orders, sets = solve(index, 5)
        print(f"Index {index}: removes {orders}, {len(sets)} solution(s)")
        for a in sets:
            left = max(abs(voltage(a, n)) for n in orders)
            print("  ", np.round(a, 4), f" V1 = {voltage(a, 1):+.4f}, largest removed harmonic = {left:.1e}")
