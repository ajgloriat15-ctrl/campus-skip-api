const { pointsFor } = require('../../src/services/scoring');

const q = { base_points: 1000, time_limit_sec: 20 };

describe('pointsFor scoring rules', () => {
  test('0 ms elapsed awards full points', () => {
    expect(pointsFor(q, true, 0)).toBe(1000);
  });

  test('at the exact time limit awards half points', () => {
    expect(pointsFor(q, true, 20000)).toBe(500);
  });

  test('half-way through the time limit awards 750 points', () => {
    expect(pointsFor(q, true, 10000)).toBe(750);
  });

  test('wrong answer awards 0 points regardless of speed', () => {
    expect(pointsFor(q, false, 0)).toBe(0);
  });

  test('1 ms late (> time limit) awards 0 points', () => {
    expect(pointsFor(q, true, 20001)).toBe(0);
  });
});
