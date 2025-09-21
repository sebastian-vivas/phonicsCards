import { useState } from 'react';
import LandingPage from './components/LandingPage';
import DeckView from './components/DeckView';
import DeckGenerationModal from './components/DeckGenerationModal';
import { generateNewDeck } from './services/deckGeneration';
import { saveCustomDeck, getCustomDecks } from './data/deckData';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [showGenerationModal, setShowGenerationModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDeckSelect = (deckId) => {
    setSelectedDeck(deckId);
    setCurrentView('deck');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
    setSelectedDeck(null);
  };

  const handleGenerateNewDeck = () => {
    setShowGenerationModal(true);
  };

  const handleStartGeneration = async () => {
    setIsGenerating(true);
    try {
      const newDeck = await generateNewDeck();
      saveCustomDeck(newDeck);
      setShowGenerationModal(false);
      setIsGenerating(false);
      // Refresh the page to show the new deck
      window.location.reload();
    } catch (error) {
      console.error('Failed to generate deck:', error);
      setIsGenerating(false);
      alert('Failed to generate new deck. Please try again.');
    }
  };

  const handleCloseModal = () => {
    if (!isGenerating) {
      setShowGenerationModal(false);
    }
  };

  return (
    <div className="app">
      {currentView === 'landing' ? (
        <LandingPage 
          onDeckSelect={handleDeckSelect}
          onGenerateNewDeck={handleGenerateNewDeck}
        />
      ) : (
        <DeckView 
          deckId={selectedDeck} 
          onBackToLanding={handleBackToLanding}
        />
      )}
      
      {showGenerationModal && (
        <DeckGenerationModal
          isGenerating={isGenerating}
          onStartGeneration={handleStartGeneration}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;
