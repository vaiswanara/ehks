export const isTitleHeaderLine = (line) => {
  if (!line) return false;
  const trimmed = line.trim();
  if (trimmed.includes('||')) return false;

  const match1 = /^\s*[\d\u0CE6-\u0CEF\u0966-\u096F\u0C66-\u0C6F\u0D66-\u0D6F]+\s*[\.\:]/i.test(trimmed);
  const match2 = /^\s*[\d\u0CE6-\u0CEF\u0966-\u096F\u0C66-\u0C6F\u0D66-\u0D6F]+/i.test(trimmed) && /(?:సంధి|ಸಂಧಿ|संधि|saṃdhi|Sandhi)/i.test(trimmed);
  return match1 || match2;
};
