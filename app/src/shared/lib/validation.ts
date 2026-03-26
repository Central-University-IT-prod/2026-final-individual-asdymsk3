const levenshteinDistance = (a: string, b: string): number => {
  const matrix: number[][] = [];

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[b.length][a.length];
};

const normalizeString = (str: string): string => {
  return str
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:'"]/g, '')
    .replace(/\s+/g, ' ');
};

export const checkAnswer = (userAnswer: string, correctAnswer: string[]): boolean => {
  const normalized = normalizeString(userAnswer);
  const correct = correctAnswer.map(answer => normalizeString(answer))

  if (correct.includes(normalized)) {
    return true;
  }

  return correct.some(c => {
    const threshold = c.length <= 3 ? 0 : Math.max(1, Math.floor(c.length / 5));
    if (threshold > 0 && levenshteinDistance(normalized, c) <= threshold) return true;
    const userWords = normalized.split(' ');
    const correctWords = c.split(' ');
    if (correctWords.length < 2) return false;
    const matching = correctWords.filter(cw =>
      userWords.some(uw => cw === uw || levenshteinDistance(uw, cw) <= Math.max(1, Math.floor(cw.length * 0.25)))
    );
    return matching.length >= Math.ceil(correctWords.length * 0.8);
  });
};
