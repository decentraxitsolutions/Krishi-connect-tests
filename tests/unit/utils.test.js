import { describe, it, expect, vi } from 'vitest';
import { cn, getHaversineDistance, generateOTP, sanitizeContent } from '@/lib/utils';

describe('lib/utils', () => {
  describe('cn', () => {
    it('merges tailwind classes correctly', () => {
      expect(cn('px-2 py-2', 'px-4')).toBe('py-2 px-4');
    });
  });

  describe('getHaversineDistance', () => {
    it('calculates distance between two points correctly', () => {
      // Distance between Mumbai (19.0760, 72.8777) and Pune (18.5204, 73.8567) is approx 120km
      const distance = getHaversineDistance(19.0760, 72.8777, 18.5204, 73.8567);
      expect(distance).toBeGreaterThan(110);
      expect(distance).toBeLessThan(130);
    });

    it('returns 0 for invalid coordinates', () => {
      expect(getHaversineDistance('invalid', 72.8777, 18.5204, 73.8567)).toBe(0);
    });
  });

  describe('generateOTP', () => {
    it('generates an OTP of correct length', () => {
      const otp = generateOTP(6);
      expect(otp).toHaveLength(6);
      expect(/^\d+$/.test(otp)).toBe(true);
    });
  });

  describe('sanitizeContent', () => {
    it('removes HTML tags', () => {
      const input = '<div>Hello <script>alert(1)</script> World</div>';
      expect(sanitizeContent(input)).toBe('Hello  World');
    });

    it('removes inline event handlers', () => {
      const input = '<img src="x" onerror="alert(1)">';
      expect(sanitizeContent(input)).toBe('');
    });
  });
});
