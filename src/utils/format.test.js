import { describe, expect, it } from 'vitest';
import { formatDexNumber, formatHeight, formatMemberName, formatName, formatNumber, formatWeight } from './format.js';

describe('formatName', () => {
  it('capitalises each word and turns hyphens into spaces', () => {
    expect(formatName('charizard')).toBe('Charizard');
    expect(formatName('solar-power')).toBe('Solar Power');
    expect(formatName('mr-mime')).toBe('Mr Mime');
  });
});

describe('formatDexNumber', () => {
  it('pads to four digits with a #', () => {
    expect(formatDexNumber(6)).toBe('#0006');
    expect(formatDexNumber(1025)).toBe('#1025');
  });
});

describe('formatNumber', () => {
  it('adds thousands separators', () => {
    expect(formatNumber(1025)).toBe('1,025');
    expect(formatNumber(12)).toBe('12');
  });
});

describe('formatHeight and formatWeight', () => {
  it('always show one decimal and the unit', () => {
    expect(formatHeight(1.7)).toBe('1.7 m');
    expect(formatHeight(2)).toBe('2.0 m');
    expect(formatWeight(90.5)).toBe('90.5 kg');
    expect(formatWeight(100)).toBe('100.0 kg');
  });
});

describe('formatMemberName', () => {
  it('shows the nickname with the species in brackets', () => {
    expect(formatMemberName({ nickname: 'Blaze', displayName: 'Charizard' })).toBe('Blaze (Charizard)');
  });

  it('shows just the species without a nickname', () => {
    expect(formatMemberName({ nickname: '', displayName: 'Charizard' })).toBe('Charizard');
  });
});
