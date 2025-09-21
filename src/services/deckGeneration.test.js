import { describe, it, expect, beforeEach, vi } from 'vitest';
import { generateNewDeck, generateDeckWithLLM } from '../services/deckGeneration';

// Mock fetch for LLM tests
global.fetch = vi.fn();

describe('Deck Generation Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset the generated combinations tracking
    vi.clearAllTimers();
  });

  describe('generateNewDeck', () => {
    it('should generate a deck with valid structure', async () => {
      const deck = await generateNewDeck();
      
      expect(deck).toHaveProperty('id');
      expect(deck).toHaveProperty('name');
      expect(deck).toHaveProperty('words');
      expect(deck).toHaveProperty('isCustom', true);
      expect(deck).toHaveProperty('generatedAt');
      
      expect(deck.id).toMatch(/^custom_\d+$/);
      expect(deck.name).toBeTruthy();
      expect(Array.isArray(deck.words)).toBe(true);
      expect(deck.words).toHaveLength(10);
    });

    it('should generate words with correct structure', async () => {
      const deck = await generateNewDeck();
      
      deck.words.forEach(word => {
        expect(word).toHaveProperty('word');
        expect(word).toHaveProperty('phonetic');
        expect(word).toHaveProperty('image');
        
        expect(typeof word.word).toBe('string');
        expect(typeof word.phonetic).toBe('string');
        expect(typeof word.image).toBe('string');
        
        expect(word.word.length).toBeGreaterThan(0);
        expect(word.phonetic.length).toBeGreaterThan(0);
        expect(word.image.length).toBeGreaterThan(0);
      });
    });

    it('should not have duplicate words in generated deck', async () => {
      const deck = await generateNewDeck();
      const words = deck.words.map(w => w.word.toLowerCase());
      const uniqueWords = new Set(words);
      
      expect(uniqueWords.size).toBe(words.length);
    });

    it('should generate different decks on multiple calls', async () => {
      const deck1 = await generateNewDeck();
      const deck2 = await generateNewDeck();
      
      // They should have different IDs
      expect(deck1.id).not.toBe(deck2.id);
      
      // They might have different themes or word combinations
      const words1 = deck1.words.map(w => w.word).sort();
      const words2 = deck2.words.map(w => w.word).sort();
      
      // At least some words should be different (very high probability)
      const hasDifferences = words1.some((word, index) => word !== words2[index]);
      expect(hasDifferences).toBe(true);
    });

    it('should handle theme selection correctly', async () => {
      const validThemes = [
        'Transportation', 'Weather', 'Body Parts', 'Clothing', 'School Supplies',
        'Sports', 'Musical Instruments', 'Ocean Animals', 'Space', 'Garden',
        'Kitchen Items', 'Bedroom Items', 'Playground', 'Farm Tools', 'Art Supplies'
      ];
      
      const deck = await generateNewDeck();
      expect(validThemes).toContain(deck.name);
    });
  });

  describe('generateDeckWithLLM', () => {
    beforeEach(() => {
      fetch.mockClear();
    });

    it('should fallback to mock when LLM fails', async () => {
      fetch.mockRejectedValueOnce(new Error('Network error'));
      
      const deck = await generateDeckWithLLM('Test Theme');
      
      expect(deck).toHaveProperty('id');
      expect(deck).toHaveProperty('name', 'Test Theme');
      expect(deck).toHaveProperty('words');
      expect(deck).toHaveProperty('isCustom', true);
      expect(deck.words).toHaveLength(10);
    });

    it('should handle invalid JSON response from LLM', async () => {
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ response: 'invalid json response' })
      });
      
      const deck = await generateDeckWithLLM('Test Theme');
      
      // Should fallback to mock generation
      expect(deck).toHaveProperty('id');
      expect(deck).toHaveProperty('name', 'Test Theme');
      expect(deck.words).toHaveLength(10);
    });

    it('should handle LLM response with duplicate words', async () => {
      const mockLLMResponse = {
        words: [
          { word: 'test', phonetic: 'test', image: '🧪' },
          { word: 'test', phonetic: 'test', image: '🧪' }, // Duplicate
          { word: 'example', phonetic: 'ex-am-pul', image: '📝' }
        ]
      };
      
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ 
          response: JSON.stringify(mockLLMResponse) 
        })
      });
      
      const deck = await generateDeckWithLLM('Test Theme');
      
      // Should fallback to mock generation due to duplicates
      expect(deck).toHaveProperty('id');
      expect(deck).toHaveProperty('name', 'Test Theme');
      expect(deck.words).toHaveLength(10);
    });

    it('should successfully process valid LLM response', async () => {
      const mockLLMResponse = {
        words: [
          { word: 'test', phonetic: 'test', image: '🧪' },
          { word: 'example', phonetic: 'ex-am-pul', image: '📝' },
          { word: 'sample', phonetic: 'sam-pul', image: '🔬' },
          { word: 'demo', phonetic: 'dem-oh', image: '🎬' },
          { word: 'trial', phonetic: 'try-ul', image: '⚖️' },
          { word: 'case', phonetic: 'kays', image: '📋' },
          { word: 'model', phonetic: 'mod-ul', image: '🏗️' },
          { word: 'pattern', phonetic: 'pat-ern', image: '🔍' },
          { word: 'template', phonetic: 'tem-playt', image: '📄' },
          { word: 'format', phonetic: 'for-mat', image: '📊' }
        ]
      };
      
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ 
          response: `Here's your deck: ${JSON.stringify(mockLLMResponse)}` 
        })
      });
      
      const deck = await generateDeckWithLLM('Test Theme');
      
      expect(deck).toHaveProperty('id');
      expect(deck).toHaveProperty('name', 'Test Theme');
      expect(deck.words).toHaveLength(10);
      expect(deck.words[0].word).toBe('test');
    });

    it('should handle network errors gracefully', async () => {
      fetch.mockRejectedValueOnce(new Error('Network error'));
      
      const deck = await generateDeckWithLLM('Test Theme');
      
      expect(deck).toHaveProperty('id');
      expect(deck).toHaveProperty('name', 'Test Theme');
      expect(deck.words).toHaveLength(10);
    });
  });

  describe('Word Pool Validation', () => {
    it('should generate valid deck structure', async () => {
      const deck = await generateNewDeck();
      
      expect(deck.words).toHaveLength(10);
      deck.words.forEach(word => {
        expect(word.word).toBeTruthy();
        expect(word.phonetic).toBeTruthy();
        expect(word.image).toBeTruthy();
      });
    });
  });
});
