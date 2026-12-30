import { describe, expect, it } from 'vitest';
import { contrast, TEAL_ON_WHITE } from './contrast';

describe('accessible brand teal', () => {
  it('the bright accent fails 4.5:1 with white text (so buttons use the deeper teal)', () => expect(contrast('#10a37f', '#ffffff')).toBeLessThan(4.5));
  it('the deeper teal passes 4.5:1 with white text', () => expect(contrast(TEAL_ON_WHITE, '#ffffff')).toBeGreaterThanOrEqual(4.5));
  it('ink labels pass on white', () => expect(contrast('#0d0d0d', '#ffffff')).toBeGreaterThanOrEqual(7));
});
