import { useState, useEffect } from 'react';
import { getAllDecks, markDeckComplete } from '../data/deckData';
import { underlineVowels } from '../utils/textUtils.jsx';

const DeckView = ({ deckId, onBackToLanding }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const allDecks = getAllDecks();
  const deck = allDecks[deckId];
  const currentWord = deck.words[currentIndex];
  const isLastWord = currentIndex === deck.words.length - 1;

  const handleNext = () => {
    if (currentIndex < deck.words.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleComplete = () => {
    markDeckComplete(deckId);
    onBackToLanding();
  };

  useEffect(() => {
    // Mark deck as complete when reaching the last word
    if (isLastWord) {
      markDeckComplete(deckId);
    }
  }, [isLastWord, deckId]);

  return (
    <div className="deck-view">
      <header className="deck-header">
        <button className="back-button" onClick={onBackToLanding}>
          ← Back to Decks
        </button>
        <h2 className="deck-title">{deck.name}</h2>
        <div className="progress-indicator">
          {currentIndex + 1} of {deck.words.length}
        </div>
      </header>

      <div className="word-card">
        <div className="word-image">
          {currentWord.image}
        </div>
        <div className="word-text">
          {underlineVowels(currentWord.word)}
        </div>
        <div className="phonetic-text">
          {currentWord.phonetic}
        </div>
      </div>

      <div className="navigation-controls">
        <button 
          className="nav-button prev-button"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
        >
          ← Previous
        </button>
        
        {isLastWord ? (
          <button className="complete-button" onClick={handleComplete}>
            🎉 Complete Deck!
          </button>
        ) : (
          <button 
            className="nav-button next-button"
            onClick={handleNext}
            disabled={currentIndex === deck.words.length - 1}
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
};

export default DeckView;
