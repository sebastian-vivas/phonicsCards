import { getAllDecks, isDeckComplete, deleteCustomDeck } from '../data/deckData';

const LandingPage = ({ onDeckSelect, onGenerateNewDeck }) => {
  const allDecks = getAllDecks();
  const deckIds = Object.keys(allDecks);

  const handleDeleteDeck = (e, deckId) => {
    e.stopPropagation(); // Prevent deck selection
    if (window.confirm('Are you sure you want to delete this AI-generated deck?')) {
      deleteCustomDeck(deckId);
      // Refresh the page to update the UI
      window.location.reload();
    }
  };

  return (
    <div className="landing-page">
      <header className="landing-header">
        <h1 className="app-title">🌟 Word Learning Decks 🌟</h1>
        <p className="app-subtitle">Choose a deck to start learning!</p>
      </header>
      
      <div className="decks-grid">
        {deckIds.map((deckId) => {
          const deck = allDecks[deckId];
          const isComplete = isDeckComplete(deckId);
          
          return (
            <div
              key={deckId}
              className={`deck-card ${isComplete ? 'completed' : ''} ${deck.isCustom ? 'custom-deck' : ''}`}
              onClick={() => onDeckSelect(deckId)}
            >
              <div className="deck-icon">
                {deck.words[0].image}
              </div>
              <h3 className="deck-name">{deck.name}</h3>
              <p className="deck-count">{deck.words.length} words</p>
              {deck.isCustom && (
                <div className="custom-badge">
                  ✨ AI Generated
                </div>
              )}
              {isComplete && (
                <div className="completion-badge">
                  ✅ Complete!
                </div>
              )}
              {deck.isCustom && (
                <button 
                  className="delete-deck-button"
                  onClick={(e) => handleDeleteDeck(e, deckId)}
                  title="Delete this AI-generated deck"
                >
                  🗑️
                </button>
              )}
            </div>
          );
        })}
        
        {/* Generate New Deck Card */}
        <div
          className="deck-card generate-card"
          onClick={onGenerateNewDeck}
        >
          <div className="deck-icon">
            ✨
          </div>
          <h3 className="deck-name">Generate New Deck</h3>
          <div className="generate-badge">
            🎲 AI Generated
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
