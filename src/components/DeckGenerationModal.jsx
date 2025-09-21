const DeckGenerationModal = ({ isGenerating, onStartGeneration, onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>🎲 Generate New Deck</h2>
          <button 
            className="close-button" 
            onClick={onClose}
            disabled={isGenerating}
          >
            ×
          </button>
        </div>
        
        <div className="modal-body">
          {!isGenerating ? (
            <>
              <p>Create a learning deck with AI-generated content!</p>
              <div className="generation-info">
                <h3>✨ What you'll get:</h3>
                <ul>
                  <li>10 age-appropriate words</li>
                  <li>Unique theme (Transportation, Weather, etc.)</li>
                  <li>Phonetic spellings for each word</li>
                  <li>Fun emoji illustrations</li>
                  <li>No duplicate words guaranteed</li>
                </ul>
              </div>
              
              <div className="modal-actions">
                <button 
                  className="generate-button"
                  onClick={onStartGeneration}
                >
                  🚀 Generate Deck
                </button>
                <button 
                  className="cancel-button"
                  onClick={onClose}
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <div className="generating-content">
              <div className="loading-spinner"></div>
              <h3>🎨 Creating your custom deck...</h3>
              <p>This may take a few moments while our AI generates unique content for you!</p>
              <div className="loading-steps">
                <div className="step">✨ Choosing theme...</div>
                <div className="step">📝 Generating words...</div>
                <div className="step">🔍 Checking for duplicates...</div>
                <div className="step">🎯 Adding phonetics...</div>
                <div className="step">🖼️ Selecting emojis...</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeckGenerationModal;
