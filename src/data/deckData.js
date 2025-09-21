// Deck data with words, phonetic spellings, and corresponding images
export const deckData = {
  colors: {
    name: "Colors",
    words: [
      { word: "red", phonetic: "red", image: "🔴" },
      { word: "blue", phonetic: "bloo", image: "🔵" },
      { word: "green", phonetic: "green", image: "🟢" },
      { word: "yellow", phonetic: "yel-oh", image: "🟡" },
      { word: "orange", phonetic: "or-ange", image: "🟠" },
      { word: "purple", phonetic: "pur-pul", image: "🟣" },
      { word: "pink", phonetic: "pink", image: "🩷" },
      { word: "brown", phonetic: "brown", image: "🤎" },
      { word: "black", phonetic: "blak", image: "⚫" },
      { word: "white", phonetic: "wite", image: "⚪" }
    ]
  },
  numbers: {
    name: "Numbers",
    words: [
      { word: "one", phonetic: "wun", image: "1️⃣" },
      { word: "two", phonetic: "too", image: "2️⃣" },
      { word: "three", phonetic: "three", image: "3️⃣" },
      { word: "four", phonetic: "for", image: "4️⃣" },
      { word: "five", phonetic: "fiv", image: "5️⃣" },
      { word: "six", phonetic: "siks", image: "6️⃣" },
      { word: "seven", phonetic: "sev-en", image: "7️⃣" },
      { word: "eight", phonetic: "ate", image: "8️⃣" },
      { word: "nine", phonetic: "nine", image: "9️⃣" },
      { word: "ten", phonetic: "ten", image: "🔟" }
    ]
  },
  animals: {
    name: "Animals",
    words: [
      { word: "cat", phonetic: "kat", image: "🐱" },
      { word: "dog", phonetic: "dog", image: "🐶" },
      { word: "bird", phonetic: "burd", image: "🐦" },
      { word: "fish", phonetic: "fish", image: "🐠" },
      { word: "cow", phonetic: "kow", image: "🐄" },
      { word: "pig", phonetic: "pig", image: "🐷" },
      { word: "horse", phonetic: "hors", image: "🐴" },
      { word: "sheep", phonetic: "sheep", image: "🐑" },
      { word: "duck", phonetic: "duk", image: "🦆" },
      { word: "rabbit", phonetic: "rab-it", image: "🐰" }
    ]
  },
  food: {
    name: "Food",
    words: [
      { word: "apple", phonetic: "ap-ul", image: "🍎" },
      { word: "banana", phonetic: "ba-na-na", image: "🍌" },
      { word: "bread", phonetic: "bred", image: "🍞" },
      { word: "milk", phonetic: "milk", image: "🥛" },
      { word: "egg", phonetic: "eg", image: "🥚" },
      { word: "cheese", phonetic: "cheez", image: "🧀" },
      { word: "pizza", phonetic: "peet-sa", image: "🍕" },
      { word: "cake", phonetic: "kayk", image: "🍰" },
      { word: "cookie", phonetic: "kook-ee", image: "🍪" },
      { word: "juice", phonetic: "joos", image: "🧃" }
    ]
  },
  shapes: {
    name: "Shapes",
    words: [
      { word: "circle", phonetic: "sur-kul", image: "⭕" },
      { word: "square", phonetic: "skwair", image: "⬜" },
      { word: "triangle", phonetic: "tri-ang-gul", image: "🔺" },
      { word: "rectangle", phonetic: "rek-tang-gul", image: "⬛" },
      { word: "oval", phonetic: "oh-val", image: "🥚" },
      { word: "star", phonetic: "star", image: "⭐" },
      { word: "heart", phonetic: "hart", image: "❤️" },
      { word: "diamond", phonetic: "di-a-mund", image: "💎" },
      { word: "hexagon", phonetic: "hek-sa-gon", image: "⬡" },
      { word: "pentagon", phonetic: "pen-ta-gon", image: "⬟" }
    ]
  }
};

// Helper function to get completion status from localStorage
export const getCompletionStatus = () => {
  const stored = localStorage.getItem('deckCompletion');
  if (!stored) return {};
  
  try {
    return JSON.parse(stored);
  } catch (error) {
    console.warn('Invalid completion data in localStorage:', error);
    return {};
  }
};

// Helper function to mark deck as complete
export const markDeckComplete = (deckId) => {
  const completion = getCompletionStatus();
  completion[deckId] = true;
  localStorage.setItem('deckCompletion', JSON.stringify(completion));
};

// Helper function to check if deck is complete
export const isDeckComplete = (deckId) => {
  const completion = getCompletionStatus();
  return completion[deckId] || false;
};

// Helper function to get all decks (including custom ones)
export const getAllDecks = () => {
  const customDecks = getCustomDecks();
  return { ...deckData, ...customDecks };
};

// Helper function to get custom decks from localStorage
export const getCustomDecks = () => {
  const stored = localStorage.getItem('customDecks');
  return stored ? JSON.parse(stored) : {};
};

// Helper function to save custom deck to localStorage
export const saveCustomDeck = (deck) => {
  const customDecks = getCustomDecks();
  customDecks[deck.id] = deck;
  localStorage.setItem('customDecks', JSON.stringify(customDecks));
};

// Helper function to delete custom deck
export const deleteCustomDeck = (deckId) => {
  const customDecks = getCustomDecks();
  delete customDecks[deckId];
  localStorage.setItem('customDecks', JSON.stringify(customDecks));
  
  // Also remove completion status
  const completion = getCompletionStatus();
  delete completion[deckId];
  localStorage.setItem('deckCompletion', JSON.stringify(completion));
};
