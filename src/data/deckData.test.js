import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  getCompletionStatus,
  markDeckComplete,
  isDeckComplete,
  getAllDecks,
  getCustomDecks,
  saveCustomDeck,
  deleteCustomDeck
} from '../data/deckData';

describe('Deck Data Utilities', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('getCompletionStatus', () => {
    it('should return empty object when no completion data exists', () => {
      const result = getCompletionStatus();
      expect(result).toEqual({});
    });

    it('should return parsed completion data from localStorage', () => {
      const mockData = { colors: true, numbers: false };
      localStorage.setItem('deckCompletion', JSON.stringify(mockData));
      
      const result = getCompletionStatus();
      expect(result).toEqual(mockData);
    });

    it('should handle invalid JSON gracefully', () => {
      localStorage.setItem('deckCompletion', 'invalid json');
      
      const result = getCompletionStatus();
      expect(result).toEqual({});
    });
  });

  describe('markDeckComplete', () => {
    it('should mark a deck as complete', () => {
      markDeckComplete('colors');
      
      const result = getCompletionStatus();
      expect(result.colors).toBe(true);
    });

    it('should preserve existing completion data', () => {
      localStorage.setItem('deckCompletion', JSON.stringify({ numbers: true }));
      markDeckComplete('colors');
      
      const result = getCompletionStatus();
      expect(result).toEqual({ numbers: true, colors: true });
    });
  });

  describe('isDeckComplete', () => {
    it('should return false for uncompleted deck', () => {
      const result = isDeckComplete('colors');
      expect(result).toBe(false);
    });

    it('should return true for completed deck', () => {
      markDeckComplete('colors');
      const result = isDeckComplete('colors');
      expect(result).toBe(true);
    });
  });

  describe('getCustomDecks', () => {
    it('should return empty object when no custom decks exist', () => {
      const result = getCustomDecks();
      expect(result).toEqual({});
    });

    it('should return parsed custom decks from localStorage', () => {
      const mockDeck = {
        id: 'custom_123',
        name: 'Test Deck',
        words: [{ word: 'test', phonetic: 'test', image: '🧪' }],
        isCustom: true
      };
      localStorage.setItem('customDecks', JSON.stringify({ custom_123: mockDeck }));
      
      const result = getCustomDecks();
      expect(result).toEqual({ custom_123: mockDeck });
    });
  });

  describe('saveCustomDeck', () => {
    it('should save a custom deck to localStorage', () => {
      const mockDeck = {
        id: 'custom_123',
        name: 'Test Deck',
        words: [{ word: 'test', phonetic: 'test', image: '🧪' }],
        isCustom: true
      };
      
      saveCustomDeck(mockDeck);
      
      const result = getCustomDecks();
      expect(result.custom_123).toEqual(mockDeck);
    });

    it('should preserve existing custom decks', () => {
      const existingDeck = {
        id: 'custom_456',
        name: 'Existing Deck',
        words: [{ word: 'existing', phonetic: 'ex-is-ting', image: '📦' }],
        isCustom: true
      };
      localStorage.setItem('customDecks', JSON.stringify({ custom_456: existingDeck }));
      
      const newDeck = {
        id: 'custom_789',
        name: 'New Deck',
        words: [{ word: 'new', phonetic: 'noo', image: '✨' }],
        isCustom: true
      };
      
      saveCustomDeck(newDeck);
      
      const result = getCustomDecks();
      expect(result).toHaveProperty('custom_456');
      expect(result).toHaveProperty('custom_789');
    });
  });

  describe('deleteCustomDeck', () => {
    it('should delete a custom deck from localStorage', () => {
      const mockDeck = {
        id: 'custom_123',
        name: 'Test Deck',
        words: [{ word: 'test', phonetic: 'test', image: '🧪' }],
        isCustom: true
      };
      saveCustomDeck(mockDeck);
      markDeckComplete('custom_123');
      
      deleteCustomDeck('custom_123');
      
      const customDecks = getCustomDecks();
      const completionStatus = getCompletionStatus();
      
      expect(customDecks).not.toHaveProperty('custom_123');
      expect(completionStatus).not.toHaveProperty('custom_123');
    });

    it('should not affect other decks when deleting', () => {
      const deck1 = { id: 'custom_123', name: 'Deck 1', words: [], isCustom: true };
      const deck2 = { id: 'custom_456', name: 'Deck 2', words: [], isCustom: true };
      
      saveCustomDeck(deck1);
      saveCustomDeck(deck2);
      markDeckComplete('custom_123');
      markDeckComplete('custom_456');
      
      deleteCustomDeck('custom_123');
      
      const customDecks = getCustomDecks();
      const completionStatus = getCompletionStatus();
      
      expect(customDecks).not.toHaveProperty('custom_123');
      expect(customDecks).toHaveProperty('custom_456');
      expect(completionStatus).not.toHaveProperty('custom_123');
      expect(completionStatus).toHaveProperty('custom_456');
    });
  });

  describe('getAllDecks', () => {
    it('should return original decks when no custom decks exist', () => {
      const result = getAllDecks();
      expect(result).toHaveProperty('colors');
      expect(result).toHaveProperty('numbers');
      expect(result).toHaveProperty('animals');
      expect(result).toHaveProperty('food');
      expect(result).toHaveProperty('shapes');
    });

    it('should include custom decks with original decks', () => {
      const customDeck = {
        id: 'custom_123',
        name: 'Custom Deck',
        words: [{ word: 'custom', phonetic: 'kus-tom', image: '🎨' }],
        isCustom: true
      };
      saveCustomDeck(customDeck);
      
      const result = getAllDecks();
      expect(result).toHaveProperty('colors');
      expect(result).toHaveProperty('custom_123');
      expect(result.custom_123).toEqual(customDeck);
    });
  });
});
