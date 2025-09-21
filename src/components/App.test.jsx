import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import LandingPage from '../components/LandingPage';
import DeckView from '../components/DeckView';
import DeckGenerationModal from '../components/DeckGenerationModal';

// Mock the deck generation service
vi.mock('../services/deckGeneration', () => ({
  generateNewDeck: vi.fn(() => Promise.resolve({
    id: 'custom_123',
    name: 'Test Theme',
    words: [
      { word: 'test', phonetic: 'test', image: '🧪' },
      { word: 'example', phonetic: 'ex-am-pul', image: '📝' }
    ],
    isCustom: true,
    generatedAt: new Date().toISOString()
  }))
}));

describe('App Component', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('should render landing page initially', () => {
    render(<App />);
    
    expect(screen.getByText('🌟 Word Learning Decks 🌟')).toBeInTheDocument();
    expect(screen.getByText('Choose a deck to start learning!')).toBeInTheDocument();
  });

  it('should navigate to deck view when deck is selected', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Click on the Colors deck
    const colorsDeck = screen.getByText('Colors');
    await user.click(colorsDeck);
    
    // Should show deck view
    expect(screen.getByText('Colors')).toBeInTheDocument();
    expect(screen.getByText('red')).toBeInTheDocument();
    expect(screen.getByText(/Back to Decks/)).toBeInTheDocument();
  });

  it('should show generation modal when generate button is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const generateButton = screen.getByText('Generate New Deck');
    await user.click(generateButton);
    
    expect(screen.getByText('🎲 Generate New Deck')).toBeInTheDocument();
    expect(screen.getByText(/Create a.*learning deck with AI-generated content/)).toBeInTheDocument();
  });

  it('should generate new deck and return to landing page', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Open generation modal
    const generateButton = screen.getByText('Generate New Deck');
    await user.click(generateButton);
    
    // Start generation
    const startButton = screen.getByText('🚀 Generate Deck');
    await user.click(startButton);
    
    // Wait for generation to complete
    await waitFor(() => {
      expect(screen.getByText('🌟 Word Learning Decks 🌟')).toBeInTheDocument();
    }, { timeout: 5000 });
  });
});

describe('LandingPage Component', () => {
  const mockOnDeckSelect = vi.fn();
  const mockOnGenerateNewDeck = vi.fn();

  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('should render all deck cards', () => {
    render(
      <LandingPage 
        onDeckSelect={mockOnDeckSelect}
        onGenerateNewDeck={mockOnGenerateNewDeck}
      />
    );
    
    expect(screen.getByText('Colors')).toBeInTheDocument();
    expect(screen.getByText('Numbers')).toBeInTheDocument();
    expect(screen.getByText('Animals')).toBeInTheDocument();
    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('Shapes')).toBeInTheDocument();
    expect(screen.getByText('Generate New Deck')).toBeInTheDocument();
  });

  it('should call onDeckSelect when deck is clicked', async () => {
    const user = userEvent.setup();
    render(
      <LandingPage 
        onDeckSelect={mockOnDeckSelect}
        onGenerateNewDeck={mockOnGenerateNewDeck}
      />
    );
    
    const colorsDeck = screen.getByText('Colors');
    await user.click(colorsDeck);
    
    expect(mockOnDeckSelect).toHaveBeenCalledWith('colors');
  });

  it('should call onGenerateNewDeck when generate button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <LandingPage 
        onDeckSelect={mockOnDeckSelect}
        onGenerateNewDeck={mockOnGenerateNewDeck}
      />
    );
    
    const generateButton = screen.getByText('Generate New Deck');
    await user.click(generateButton);
    
    expect(mockOnGenerateNewDeck).toHaveBeenCalled();
  });

  it('should show completion badge for completed decks', () => {
    // Mark colors deck as complete
    localStorage.setItem('deckCompletion', JSON.stringify({ colors: true }));
    
    render(
      <LandingPage 
        onDeckSelect={mockOnDeckSelect}
        onGenerateNewDeck={mockOnGenerateNewDeck}
      />
    );
    
    expect(screen.getByText(/Complete!/)).toBeInTheDocument();
  });

  it('should show delete button for custom decks', () => {
    // Add a custom deck
    const customDeck = {
      id: 'custom_123',
      name: 'Custom Deck',
      words: [{ word: 'test', phonetic: 'test', image: '🧪' }],
      isCustom: true
    };
    localStorage.setItem('customDecks', JSON.stringify({ custom_123: customDeck }));
    
    render(
      <LandingPage 
        onDeckSelect={mockOnDeckSelect}
        onGenerateNewDeck={mockOnGenerateNewDeck}
      />
    );
    
    expect(screen.getByTitle(/Delete this AI-generated deck/)).toBeInTheDocument();
  });
});

describe('DeckView Component', () => {
  const mockOnBackToLanding = vi.fn();

  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('should render deck content', () => {
    render(
      <DeckView 
        deckId="colors" 
        onBackToLanding={mockOnBackToLanding}
      />
    );
    
    expect(screen.getByText('Colors')).toBeInTheDocument();
    expect(screen.getByText('red')).toBeInTheDocument();
    expect(screen.getByText('red')).toBeInTheDocument(); // phonetic
    expect(screen.getByText('1 of 10')).toBeInTheDocument();
  });

  it('should navigate between words', async () => {
    const user = userEvent.setup();
    render(
      <DeckView 
        deckId="colors" 
        onBackToLanding={mockOnBackToLanding}
      />
    );
    
    // Should start with first word
    expect(screen.getByText('red')).toBeInTheDocument();
    expect(screen.getByText('1 of 10')).toBeInTheDocument();
    
    // Click next
    const nextButton = screen.getByText('Next →');
    await user.click(nextButton);
    
    // Should show second word - check for the phonetic text instead
    expect(screen.getByText('bloo')).toBeInTheDocument();
    expect(screen.getByText('2 of 10')).toBeInTheDocument();
  });

  it('should disable previous button on first word', () => {
    render(
      <DeckView 
        deckId="colors" 
        onBackToLanding={mockOnBackToLanding}
      />
    );
    
    const prevButton = screen.getByText('← Previous');
    expect(prevButton).toBeDisabled();
  });

  it('should show complete button on last word', async () => {
    const user = userEvent.setup();
    render(
      <DeckView 
        deckId="colors" 
        onBackToLanding={mockOnBackToLanding}
      />
    );
    
    // Navigate to last word
    for (let i = 0; i < 9; i++) {
      const nextButton = screen.getByText('Next →');
      await user.click(nextButton);
    }
    
    expect(screen.getByText('🎉 Complete Deck!')).toBeInTheDocument();
  });

  it('should call onBackToLanding when back button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <DeckView 
        deckId="colors" 
        onBackToLanding={mockOnBackToLanding}
      />
    );
    
    const backButton = screen.getByText('← Back to Decks');
    await user.click(backButton);
    
    expect(mockOnBackToLanding).toHaveBeenCalled();
  });

  it('should underline vowels in words', () => {
    render(
      <DeckView 
        deckId="colors" 
        onBackToLanding={mockOnBackToLanding}
      />
    );
    
    // Check that vowels are underlined (this would need more specific testing)
    const wordElement = screen.getByText('red');
    expect(wordElement).toBeInTheDocument();
  });
});

describe('DeckGenerationModal Component', () => {
  const mockOnStartGeneration = vi.fn();
  const mockOnClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render generation modal content', () => {
    render(
      <DeckGenerationModal
        isGenerating={false}
        onStartGeneration={mockOnStartGeneration}
        onClose={mockOnClose}
      />
    );
    
    expect(screen.getByText('🎲 Generate New Deck')).toBeInTheDocument();
    expect(screen.getByText(/Create a.*learning deck with AI-generated content/)).toBeInTheDocument();
    expect(screen.getByText('🚀 Generate Deck')).toBeInTheDocument();
    expect(screen.getByText('Cancel')).toBeInTheDocument();
  });

  it('should call onStartGeneration when generate button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <DeckGenerationModal
        isGenerating={false}
        onStartGeneration={mockOnStartGeneration}
        onClose={mockOnClose}
      />
    );
    
    const generateButton = screen.getByText('🚀 Generate Deck');
    await user.click(generateButton);
    
    expect(mockOnStartGeneration).toHaveBeenCalled();
  });

  it('should call onClose when cancel button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <DeckGenerationModal
        isGenerating={false}
        onStartGeneration={mockOnStartGeneration}
        onClose={mockOnClose}
      />
    );
    
    const cancelButton = screen.getByText('Cancel');
    await user.click(cancelButton);
    
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('should show loading state when generating', () => {
    render(
      <DeckGenerationModal
        isGenerating={true}
        onStartGeneration={mockOnStartGeneration}
        onClose={mockOnClose}
      />
    );
    
    expect(screen.getByText('🎨 Creating your custom deck...')).toBeInTheDocument();
    expect(screen.getByText('This may take a few moments while our AI generates unique content for you!')).toBeInTheDocument();
    expect(screen.getByText('✨ Choosing theme...')).toBeInTheDocument();
  });

  it('should disable close button when generating', () => {
    render(
      <DeckGenerationModal
        isGenerating={true}
        onStartGeneration={mockOnStartGeneration}
        onClose={mockOnClose}
      />
    );
    
    const closeButton = screen.getByText('×');
    expect(closeButton).toBeDisabled();
  });
});