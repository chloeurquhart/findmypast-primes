import { describe, expect, it } from 'vitest';
import { MAX_N, validateInput } from '../src/validateInput.js';

describe('validateInput', () => {
  describe('accepts whole numbers', () => {
    it('returns the input as a number', () => {
      expect(validateInput('10')).toEqual({ ok: true, value: 10 });
    });

    it('ignores spaces around the number', () => {
      expect(validateInput(' 10 ')).toEqual({ ok: true, value: 10 });
    });
  });

  describe('rejects anything that is not a whole number', () => {
    it.each([
      ['an empty input', ''],
      ['only spaces', '   '],
      ['letters', 'abc'],
      ['a decimal', '2.5'],
      ['a negative number', '-3'],
      ['scientific notation', '1e3'],
      ['only symbols', '%^&'],
      ['a symbol before the number', '$10'],
      ['a symbol after the number', '10%'],
      ['a missing value', undefined],
    ])('rejects %s', (_description, input) => {
      expect(validateInput(input)).toEqual({
        ok: false,
        error: `Enter a whole number from 1 to ${MAX_N}.`,
      });
    });
  });

  describe('enforces the allowed range', () => {
    it('accepts 1, the minimum allowed value', () => {
        expect(validateInput('1')).toEqual({ ok: true, value: 1 });
    });

    it('accepts MAX_N, the maximum allowed value', () => {
        expect(validateInput(String(MAX_N))).toEqual({ ok: true, value: MAX_N });
    });

    it('rejects 0, below the minimum allowed value', () => {
        expect(validateInput('0')).toEqual({
            ok: false,
            error: `Enter a whole number from 1 to ${MAX_N}.`,
        });
    });

    it('rejects MAX_N + 1, above the maximum allowed value', () => {
        expect(validateInput(String(MAX_N + 1))).toEqual({
            ok: false,
            error: `Enter a whole number from 1 to ${MAX_N}.`,
        });
    });
  });
});