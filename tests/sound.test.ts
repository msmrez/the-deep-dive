import { describe, expect, it } from 'vitest';
import { activityGain, panFor, Sound } from '../src/sound/sound';

describe('sound mapping', () => {
  it('is silent for a step that changed nothing', () => {
    expect(activityGain(0)).toBe(0);
  });

  it('grows with change but stays quiet', () => {
    expect(activityGain(2)).toBeGreaterThan(activityGain(1));
    expect(activityGain(40)).toBeGreaterThan(activityGain(4));
    expect(activityGain(7200)).toBeLessThanOrEqual(0.05);
  });

  it('pans toward where the change is, within a gentle range', () => {
    expect(panFor(60, 60, 30)).toBe(0);
    expect(panFor(90, 60, 30)).toBeCloseTo(0.6);
    expect(panFor(0, 60, 30)).toBe(-0.6);
    expect(panFor(70, 60, 0)).toBe(0);
  });
});

describe('Sound', () => {
  it('is off by default and does nothing without an audio context', () => {
    const s = new Sound();
    expect(s.on).toBe(false);
    expect(() => {
      s.activity(10, 0);
      s.cause();
      s.diverged();
      s.reconverged();
      s.lost();
    }).not.toThrow();
  });
});
