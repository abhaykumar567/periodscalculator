import { describe, it, expect } from 'vitest';
import { calculateCycle } from '@/lib/calculator';

describe('calculateCycle', () => {
  it('calculates next period and fertile window', () => {
    const result = calculateCycle({ lastPeriodStart: '2026-01-01', cycleLength: 28, periodLength: 5, lutealLength: 14 });
    expect(result.nextPeriodStart).toBe('2026-01-29');
    expect(result.ovulationDate).toBe('2026-01-15');
    expect(result.fertileStart).toBe('2026-01-10');
    expect(result.fertileEnd).toBe('2026-01-16');
  });
});
