import { describe, it, expect } from 'vitest';
import { underlineVowels } from '../utils/textUtils';

describe('Text Utilities', () => {
  describe('underlineVowels', () => {
    it('should underline vowels in a word', () => {
      const result = underlineVowels('cat');
      
      expect(result).toHaveLength(3);
      expect(result[0].props.children).toBe('c');
      expect(result[1].props.children).toBe('a');
      expect(result[2].props.children).toBe('t');
      
      // Check that 'a' has the vowel-letter class
      expect(result[1].props.className).toBe('vowel-letter');
      expect(result[0].props.className).toBeUndefined();
      expect(result[2].props.className).toBeUndefined();
    });

    it('should handle multiple vowels', () => {
      const result = underlineVowels('apple');
      
      expect(result).toHaveLength(5);
      expect(result[0].props.children).toBe('a');
      expect(result[1].props.children).toBe('p');
      expect(result[2].props.children).toBe('p');
      expect(result[3].props.children).toBe('l');
      expect(result[4].props.children).toBe('e');
      
      // Check vowel classes
      expect(result[0].props.className).toBe('vowel-letter');
      expect(result[4].props.className).toBe('vowel-letter');
      expect(result[1].props.className).toBeUndefined();
      expect(result[2].props.className).toBeUndefined();
      expect(result[3].props.className).toBeUndefined();
    });

    it('should handle uppercase vowels', () => {
      const result = underlineVowels('Elephant');
      
      expect(result).toHaveLength(8);
      expect(result[0].props.children).toBe('E');
      expect(result[2].props.children).toBe('e');
      expect(result[4].props.children).toBe('h');
      
      // All vowels should be underlined regardless of case
      expect(result[0].props.className).toBe('vowel-letter');
      expect(result[2].props.className).toBe('vowel-letter');
      expect(result[4].props.className).toBeUndefined(); // 'h' is not a vowel
    });

    it('should handle words with no vowels', () => {
      const result = underlineVowels('xyz');
      
      expect(result).toHaveLength(3);
      expect(result[0].props.children).toBe('x');
      expect(result[1].props.children).toBe('y');
      expect(result[2].props.children).toBe('z');
      
      // No vowels should be underlined
      expect(result[0].props.className).toBeUndefined();
      expect(result[1].props.className).toBeUndefined();
      expect(result[2].props.className).toBeUndefined();
    });

    it('should handle empty string', () => {
      const result = underlineVowels('');
      
      expect(result).toHaveLength(0);
    });

    it('should handle single character', () => {
      const result = underlineVowels('a');
      
      expect(result).toHaveLength(1);
      expect(result[0].props.children).toBe('a');
      expect(result[0].props.className).toBe('vowel-letter');
    });

    it('should handle all vowels', () => {
      const result = underlineVowels('aeiou');
      
      expect(result).toHaveLength(5);
      result.forEach((char, index) => {
        expect(char.props.children).toBe('aeiou'[index]);
        expect(char.props.className).toBe('vowel-letter');
      });
    });

    it('should handle mixed case vowels', () => {
      const result = underlineVowels('aEiOu');
      
      expect(result).toHaveLength(5);
      result.forEach((char, index) => {
        expect(char.props.children).toBe('aEiOu'[index]);
        expect(char.props.className).toBe('vowel-letter');
      });
    });

    it('should handle words with repeated vowels', () => {
      const result = underlineVowels('aardvark');
      
      expect(result).toHaveLength(8);
      expect(result[0].props.children).toBe('a');
      expect(result[1].props.children).toBe('a');
      expect(result[2].props.children).toBe('r');
      expect(result[3].props.children).toBe('d');
      expect(result[4].props.children).toBe('v');
      expect(result[5].props.children).toBe('a');
      expect(result[6].props.children).toBe('r');
      expect(result[7].props.children).toBe('k');
      
      // All 'a' vowels should be underlined
      expect(result[0].props.className).toBe('vowel-letter');
      expect(result[1].props.className).toBe('vowel-letter');
      expect(result[5].props.className).toBe('vowel-letter');
      
      // Consonants should not be underlined
      expect(result[2].props.className).toBeUndefined();
      expect(result[3].props.className).toBeUndefined();
      expect(result[4].props.className).toBeUndefined();
      expect(result[6].props.className).toBeUndefined();
      expect(result[7].props.className).toBeUndefined();
    });
  });
});
