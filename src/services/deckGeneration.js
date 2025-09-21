// Deck generation service using LLM API
export const generateNewDeck = async () => {
  try {
    // Generate a random theme
    const themes = [
      "Transportation", "Weather", "Body Parts", "Clothing", "School Supplies",
      "Sports", "Musical Instruments", "Ocean Animals", "Space", "Garden",
      "Kitchen Items", "Bedroom Items", "Playground", "Farm Tools", "Art Supplies"
    ];
    
    const randomTheme = themes[Math.floor(Math.random() * themes.length)];
    
    // Generate deck with duplicate checking
    const mockDeck = await generateMockDeckWithValidation(randomTheme);
    
    return mockDeck;
  } catch (error) {
    console.error('Error generating deck:', error);
    throw new Error('Failed to generate new deck');
  }
};

// Check if deck has duplicate words
const hasDuplicateWords = (words) => {
  const wordSet = new Set();
  for (const wordObj of words) {
    if (wordSet.has(wordObj.word.toLowerCase())) {
      return true;
    }
    wordSet.add(wordObj.word.toLowerCase());
  }
  return false;
};

// Generate deck with validation (retry if duplicates found)
const generateMockDeckWithValidation = async (theme, maxRetries = 3) => {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    const deck = await generateMockDeck(theme);
    
    if (!hasDuplicateWords(deck.words)) {
      return deck;
    }
    
    console.warn(`Attempt ${attempt + 1}: Duplicate words found, retrying...`);
  }
  
  throw new Error('Unable to generate deck without duplicate words after multiple attempts');
};

// Mock deck generation (replace with actual LLM call)
const generateMockDeck = async (theme) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Generate unique words based on theme with randomization
  const words = generateUniqueWordsForTheme(theme);
  
  return {
    id: `custom_${Date.now()}`,
    name: theme,
    words: words,
    isCustom: true,
    generatedAt: new Date().toISOString()
  };
};

// Track generated deck combinations to avoid repeats
let generatedCombinations = new Set();

// Generate unique words for any theme
const generateUniqueWordsForTheme = (theme) => {
  const themeWordPools = {
    "Transportation": [
      { word: "car", phonetic: "kar", image: "🚗" },
      { word: "bus", phonetic: "bus", image: "🚌" },
      { word: "train", phonetic: "trayn", image: "🚂" },
      { word: "plane", phonetic: "playn", image: "✈️" },
      { word: "boat", phonetic: "boht", image: "🚤" },
      { word: "bike", phonetic: "bike", image: "🚲" },
      { word: "truck", phonetic: "truk", image: "🚚" },
      { word: "ship", phonetic: "ship", image: "🚢" },
      { word: "taxi", phonetic: "tak-see", image: "🚕" },
      { word: "helicopter", phonetic: "hel-i-kop-ter", image: "🚁" },
      { word: "motorcycle", phonetic: "moh-ter-sy-kul", image: "🏍️" },
      { word: "scooter", phonetic: "skoo-ter", image: "🛴" },
      { word: "subway", phonetic: "sub-way", image: "🚇" },
      { word: "ferry", phonetic: "fer-ee", image: "⛴️" },
      { word: "rocket", phonetic: "rok-et", image: "🚀" }
    ],
    "Weather": [
      { word: "sun", phonetic: "sun", image: "☀️" },
      { word: "rain", phonetic: "rayn", image: "🌧️" },
      { word: "snow", phonetic: "snoh", image: "❄️" },
      { word: "cloud", phonetic: "klowd", image: "☁️" },
      { word: "wind", phonetic: "wind", image: "💨" },
      { word: "storm", phonetic: "storm", image: "⛈️" },
      { word: "rainbow", phonetic: "rayn-boh", image: "🌈" },
      { word: "lightning", phonetic: "lite-ning", image: "⚡" },
      { word: "tornado", phonetic: "tor-nay-doh", image: "🌪️" },
      { word: "fog", phonetic: "fog", image: "🌫️" },
      { word: "hail", phonetic: "hayl", image: "🧊" },
      { word: "frost", phonetic: "frost", image: "❄️" },
      { word: "mist", phonetic: "mist", image: "🌫️" },
      { word: "breeze", phonetic: "breez", image: "🍃" },
      { word: "drizzle", phonetic: "driz-ul", image: "🌦️" }
    ],
    "Body Parts": [
      { word: "head", phonetic: "hed", image: "👤" },
      { word: "eye", phonetic: "eye", image: "👁️" },
      { word: "nose", phonetic: "nohz", image: "👃" },
      { word: "mouth", phonetic: "mowth", image: "👄" },
      { word: "ear", phonetic: "eer", image: "👂" },
      { word: "hand", phonetic: "hand", image: "✋" },
      { word: "foot", phonetic: "foot", image: "🦶" },
      { word: "arm", phonetic: "arm", image: "💪" },
      { word: "leg", phonetic: "leg", image: "🦵" },
      { word: "finger", phonetic: "fing-ger", image: "👆" },
      { word: "toe", phonetic: "toh", image: "🦶" },
      { word: "knee", phonetic: "nee", image: "🦵" },
      { word: "elbow", phonetic: "el-boh", image: "💪" },
      { word: "shoulder", phonetic: "shohl-der", image: "👤" },
      { word: "chest", phonetic: "chest", image: "👤" }
    ],
    "Clothing": [
      { word: "shirt", phonetic: "shurt", image: "👕" },
      { word: "pants", phonetic: "pants", image: "👖" },
      { word: "dress", phonetic: "dres", image: "👗" },
      { word: "shoes", phonetic: "shooz", image: "👟" },
      { word: "hat", phonetic: "hat", image: "🧢" },
      { word: "socks", phonetic: "soks", image: "🧦" },
      { word: "jacket", phonetic: "jak-et", image: "🧥" },
      { word: "skirt", phonetic: "skurt", image: "👗" },
      { word: "boots", phonetic: "boots", image: "👢" },
      { word: "gloves", phonetic: "gluvs", image: "🧤" },
      { word: "scarf", phonetic: "skarf", image: "🧣" },
      { word: "belt", phonetic: "belt", image: "👖" },
      { word: "tie", phonetic: "tye", image: "👔" },
      { word: "coat", phonetic: "koht", image: "🧥" },
      { word: "sweater", phonetic: "swet-er", image: "👕" }
    ],
    "School Supplies": [
      { word: "pencil", phonetic: "pen-sul", image: "✏️" },
      { word: "paper", phonetic: "pay-per", image: "📄" },
      { word: "book", phonetic: "book", image: "📚" },
      { word: "eraser", phonetic: "i-ray-ser", image: "🧹" },
      { word: "ruler", phonetic: "roo-ler", image: "📏" },
      { word: "crayon", phonetic: "kray-on", image: "🖍️" },
      { word: "backpack", phonetic: "bak-pak", image: "🎒" },
      { word: "notebook", phonetic: "noht-book", image: "📓" },
      { word: "marker", phonetic: "mar-ker", image: "🖊️" },
      { word: "glue", phonetic: "gloo", image: "🧴" },
      { word: "scissors", phonetic: "siz-ers", image: "✂️" },
      { word: "calculator", phonetic: "kal-kyu-lay-ter", image: "🧮" },
      { word: "stapler", phonetic: "stay-pler", image: "📎" },
      { word: "folder", phonetic: "fohl-der", image: "📁" },
      { word: "binder", phonetic: "byn-der", image: "📋" }
    ],
    "Sports": [
      { word: "ball", phonetic: "bawl", image: "⚽" },
      { word: "bat", phonetic: "bat", image: "🏏" },
      { word: "goal", phonetic: "gohl", image: "🥅" },
      { word: "team", phonetic: "teem", image: "👥" },
      { word: "game", phonetic: "gaym", image: "🎮" },
      { word: "score", phonetic: "skor", image: "📊" },
      { word: "player", phonetic: "play-er", image: "🏃" },
      { word: "field", phonetic: "feeld", image: "🏟️" },
      { word: "court", phonetic: "kort", image: "🏟️" },
      { word: "match", phonetic: "mach", image: "🏆" },
      { word: "winner", phonetic: "win-er", image: "🏅" },
      { word: "trophy", phonetic: "troh-fee", image: "🏆" },
      { word: "medal", phonetic: "med-ul", image: "🥇" },
      { word: "coach", phonetic: "kohch", image: "👨‍🏫" },
      { word: "uniform", phonetic: "yoo-ni-form", image: "👕" }
    ],
    "Musical Instruments": [
      { word: "piano", phonetic: "pee-an-oh", image: "🎹" },
      { word: "guitar", phonetic: "gi-tar", image: "🎸" },
      { word: "drum", phonetic: "drum", image: "🥁" },
      { word: "violin", phonetic: "vy-oh-lin", image: "🎻" },
      { word: "flute", phonetic: "floot", image: "🎵" },
      { word: "trumpet", phonetic: "trum-pet", image: "🎺" },
      { word: "saxophone", phonetic: "sak-so-fohn", image: "🎷" },
      { word: "harp", phonetic: "harp", image: "🪕" },
      { word: "cello", phonetic: "chel-oh", image: "🎻" },
      { word: "clarinet", phonetic: "klar-i-net", image: "🎵" },
      { word: "trombone", phonetic: "trom-bohn", image: "🎺" },
      { word: "xylophone", phonetic: "zy-lo-fohn", image: "🎵" },
      { word: "harmonica", phonetic: "har-mon-i-ka", image: "🎵" },
      { word: "banjo", phonetic: "ban-joh", image: "🪕" },
      { word: "accordion", phonetic: "a-kor-dee-on", image: "🎵" }
    ],
    "Ocean Animals": [
      { word: "whale", phonetic: "wayl", image: "🐋" },
      { word: "shark", phonetic: "shark", image: "🦈" },
      { word: "dolphin", phonetic: "dol-fin", image: "🐬" },
      { word: "octopus", phonetic: "ok-toh-pus", image: "🐙" },
      { word: "jellyfish", phonetic: "jel-ee-fish", image: "🪼" },
      { word: "seahorse", phonetic: "see-hors", image: "🦄" },
      { word: "starfish", phonetic: "star-fish", image: "⭐" },
      { word: "crab", phonetic: "krab", image: "🦀" },
      { word: "lobster", phonetic: "lob-ster", image: "🦞" },
      { word: "turtle", phonetic: "tur-tul", image: "🐢" },
      { word: "seal", phonetic: "seel", image: "🦭" },
      { word: "penguin", phonetic: "pen-gwin", image: "🐧" },
      { word: "squid", phonetic: "skwid", image: "🦑" },
      { word: "ray", phonetic: "ray", image: "🐠" },
      { word: "eel", phonetic: "eel", image: "🐍" }
    ],
    "Space": [
      { word: "rocket", phonetic: "rok-et", image: "🚀" },
      { word: "planet", phonetic: "plan-et", image: "🪐" },
      { word: "star", phonetic: "star", image: "⭐" },
      { word: "moon", phonetic: "moon", image: "🌙" },
      { word: "sun", phonetic: "sun", image: "☀️" },
      { word: "astronaut", phonetic: "as-tro-nawt", image: "👨‍🚀" },
      { word: "satellite", phonetic: "sat-i-lyt", image: "🛰️" },
      { word: "comet", phonetic: "kom-et", image: "☄️" },
      { word: "galaxy", phonetic: "gal-ak-see", image: "🌌" },
      { word: "telescope", phonetic: "tel-i-skohp", image: "🔭" },
      { word: "meteor", phonetic: "mee-tee-or", image: "☄️" },
      { word: "orbit", phonetic: "or-bit", image: "🔄" },
      { word: "gravity", phonetic: "grav-i-tee", image: "⬇️" },
      { word: "spacecraft", phonetic: "spays-kraft", image: "🚀" },
      { word: "nebula", phonetic: "neb-yu-la", image: "🌌" }
    ],
    "Garden": [
      { word: "flower", phonetic: "flow-er", image: "🌸" },
      { word: "tree", phonetic: "tree", image: "🌳" },
      { word: "grass", phonetic: "gras", image: "🌱" },
      { word: "seed", phonetic: "seed", image: "🌰" },
      { word: "leaf", phonetic: "leef", image: "🍃" },
      { word: "root", phonetic: "root", image: "🌱" },
      { word: "stem", phonetic: "stem", image: "🌿" },
      { word: "bud", phonetic: "bud", image: "🌱" },
      { word: "fruit", phonetic: "froot", image: "🍎" },
      { word: "vegetable", phonetic: "vej-ta-bul", image: "🥕" },
      { word: "soil", phonetic: "soyl", image: "🌱" },
      { word: "water", phonetic: "waw-ter", image: "💧" },
      { word: "sunlight", phonetic: "sun-lyt", image: "☀️" },
      { word: "shovel", phonetic: "shuv-ul", image: "🪣" },
      { word: "pot", phonetic: "pot", image: "🪴" }
    ],
    "Kitchen Items": [
      { word: "spoon", phonetic: "spoon", image: "🥄" },
      { word: "fork", phonetic: "fork", image: "🍴" },
      { word: "knife", phonetic: "nyfe", image: "🔪" },
      { word: "plate", phonetic: "playt", image: "🍽️" },
      { word: "bowl", phonetic: "bohl", image: "🥣" },
      { word: "cup", phonetic: "kup", image: "☕" },
      { word: "glass", phonetic: "glas", image: "🥛" },
      { word: "pan", phonetic: "pan", image: "🍳" },
      { word: "pot", phonetic: "pot", image: "🍲" },
      { word: "oven", phonetic: "uv-en", image: "🔥" },
      { word: "stove", phonetic: "stohv", image: "🔥" },
      { word: "refrigerator", phonetic: "ri-frij-er-ay-ter", image: "🧊" },
      { word: "microwave", phonetic: "my-kroh-wayv", image: "📡" },
      { word: "toaster", phonetic: "toh-ster", image: "🍞" },
      { word: "blender", phonetic: "blen-der", image: "🥤" }
    ],
    "Art Supplies": [
      { word: "paint", phonetic: "paynt", image: "🎨" },
      { word: "brush", phonetic: "brush", image: "🖌️" },
      { word: "canvas", phonetic: "kan-vas", image: "🖼️" },
      { word: "pencil", phonetic: "pen-sul", image: "✏️" },
      { word: "crayon", phonetic: "kray-on", image: "🖍️" },
      { word: "marker", phonetic: "mar-ker", image: "🖊️" },
      { word: "paper", phonetic: "pay-per", image: "📄" },
      { word: "scissors", phonetic: "siz-ers", image: "✂️" },
      { word: "glue", phonetic: "gloo", image: "🧴" },
      { word: "tape", phonetic: "tayp", image: "📏" },
      { word: "eraser", phonetic: "i-ray-ser", image: "🧹" },
      { word: "ruler", phonetic: "roo-ler", image: "📏" },
      { word: "palette", phonetic: "pal-et", image: "🎨" },
      { word: "easel", phonetic: "ee-zul", image: "🖼️" },
      { word: "clay", phonetic: "klay", image: "🏺" }
    ],
    "Bedroom Items": [
      { word: "bed", phonetic: "bed", image: "🛏️" },
      { word: "pillow", phonetic: "pil-oh", image: "🛏️" },
      { word: "blanket", phonetic: "blang-ket", image: "🛏️" },
      { word: "dresser", phonetic: "dres-er", image: "🪞" },
      { word: "mirror", phonetic: "mir-or", image: "🪞" },
      { word: "lamp", phonetic: "lamp", image: "💡" },
      { word: "closet", phonetic: "kloz-et", image: "🚪" },
      { word: "drawer", phonetic: "draw-er", image: "🗄️" },
      { word: "nightstand", phonetic: "nyt-stand", image: "🛏️" },
      { word: "alarm", phonetic: "a-larm", image: "⏰" },
      { word: "toy", phonetic: "toy", image: "🧸" },
      { word: "book", phonetic: "book", image: "📚" },
      { word: "picture", phonetic: "pik-cher", image: "🖼️" },
      { word: "curtain", phonetic: "kur-ten", image: "🪟" },
      { word: "rug", phonetic: "rug", image: "🪞" }
    ],
    "Playground": [
      { word: "swing", phonetic: "swing", image: "🪁" },
      { word: "slide", phonetic: "slyd", image: "🛝" },
      { word: "seesaw", phonetic: "see-saw", image: "🛝" },
      { word: "jungle", phonetic: "jung-gul", image: "🪜" },
      { word: "monkey", phonetic: "mung-kee", image: "🐒" },
      { word: "bars", phonetic: "barz", image: "🪜" },
      { word: "sandbox", phonetic: "sand-boks", image: "🏖️" },
      { word: "merry", phonetic: "mer-ee", image: "🎠" },
      { word: "round", phonetic: "rownd", image: "🎠" },
      { word: "tire", phonetic: "tyr", image: "🛞" },
      { word: "tunnel", phonetic: "tun-ul", image: "🚇" },
      { word: "bridge", phonetic: "brij", image: "🌉" },
      { word: "climber", phonetic: "klym-er", image: "🧗" },
      { word: "spinner", phonetic: "spin-er", image: "🌪️" },
      { word: "spring", phonetic: "spring", image: "🦘" }
    ],
    "Farm Tools": [
      { word: "tractor", phonetic: "trak-ter", image: "🚜" },
      { word: "plow", phonetic: "plow", image: "🚜" },
      { word: "hoe", phonetic: "hoh", image: "🪣" },
      { word: "rake", phonetic: "rayk", image: "🪣" },
      { word: "shovel", phonetic: "shuv-ul", image: "🪣" },
      { word: "pitchfork", phonetic: "pich-fork", image: "🍴" },
      { word: "wheelbarrow", phonetic: "weel-bar-oh", image: "🛒" },
      { word: "scythe", phonetic: "syth", image: "🔪" },
      { word: "sickle", phonetic: "sik-ul", image: "🔪" },
      { word: "basket", phonetic: "bas-ket", image: "🧺" },
      { word: "bucket", phonetic: "buk-et", image: "🪣" },
      { word: "rope", phonetic: "rohp", image: "🪢" },
      { word: "hammer", phonetic: "ham-er", image: "🔨" },
      { word: "nail", phonetic: "nayl", image: "📌" },
      { word: "wire", phonetic: "wyr", image: "🔌" }
    ]
  };

  // Get the word pool for the theme
  const wordPool = themeWordPools[theme] || themeWordPools["Transportation"];
  
  // Try to generate a unique combination
  let attempts = 0;
  const maxAttempts = 10;
  
  while (attempts < maxAttempts) {
    // Shuffle the array and pick 10 unique words
    const shuffled = [...wordPool].sort(() => Math.random() - 0.5);
    const selectedWords = shuffled.slice(0, 10);
    
    // Create a signature for this combination
    const signature = selectedWords.map(w => w.word).sort().join(',');
    
    // Check if we've seen this combination before
    if (!generatedCombinations.has(signature)) {
      generatedCombinations.add(signature);
      return selectedWords;
    }
    
    attempts++;
  }
  
  // If we can't find a unique combination, return the last attempt
  const shuffled = [...wordPool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 10);
};

// Function to call actual LLM API (Ollama example)
export const generateDeckWithLLM = async (theme) => {
  try {
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama2',
        prompt: `Generate 10 simple words for 5-7 year old children learning to read, themed around "${theme}". 
        IMPORTANT: Each word must be unique - no duplicates allowed.
        For each word, provide:
        1. The word itself
        2. A simple phonetic spelling (like "kat" for "cat")
        3. An appropriate emoji
        
        Format as JSON:
        {
          "words": [
            {"word": "example", "phonetic": "ex-am-pul", "image": "📝"}
          ]
        }`,
        stream: false
      })
    });
    
    if (!response.ok) {
      throw new Error('LLM API request failed');
    }
    
    const data = await response.json();
    const generatedContent = data.response;
    
    // Parse the JSON response
    const jsonMatch = generatedContent.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid JSON response from LLM');
    }
    
    const parsedData = JSON.parse(jsonMatch[0]);
    
    // Check for duplicates
    if (hasDuplicateWords(parsedData.words)) {
      throw new Error('LLM generated duplicate words');
    }
    
    return {
      id: `custom_${Date.now()}`,
      name: theme,
      words: parsedData.words,
      isCustom: true,
      generatedAt: new Date().toISOString()
    };
  } catch (error) {
    console.error('LLM generation failed, falling back to mock:', error);
    return await generateMockDeckWithValidation(theme);
  }
};
