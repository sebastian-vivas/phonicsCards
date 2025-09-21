// Utility function to underline vowels in words
export const underlineVowels = (word) => {
  const vowels = ['a', 'e', 'i', 'o', 'u'];
  return word.split('').map((letter, index) => {
    const isVowel = vowels.includes(letter.toLowerCase());
    return isVowel ? (
      <span key={index} className="vowel-letter">{letter}</span>
    ) : (
      <span key={index}>{letter}</span>
    );
  });
};
