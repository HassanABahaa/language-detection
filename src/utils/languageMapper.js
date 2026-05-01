import { iso6393 } from 'iso-639-3';

// Map common ISO-639-1 language codes to Flag Emojis
const languageToFlagMap = {
  'en': '🇺🇸',
  'ar': '🇪🇬',
  'fr': '🇫🇷',
  'es': '🇪🇸',
  'de': '🇩🇪',
  'it': '🇮🇹',
  'pt': '🇧🇷',
  'ru': '🇷🇺',
  'zh': '🇨🇳',
  'ja': '🇯🇵',
  'ko': '🇰🇷',
  'hi': '🇮🇳',
  'tr': '🇹🇷',
  'nl': '🇳🇱',
};

export function getLanguageInfo(francCode) {
  if (francCode === 'und') {
    return { name: 'Unknown', flag: '🏳️', iso6391: null };
  }

  const langData = iso6393.find(i => i.iso6393 === francCode || i.iso6391 === francCode);
  
  if (!langData) {
    // If not found in iso6393, try to at least get a flag if it's a 2-letter code
    const flag = languageToFlagMap[francCode] || '🏳️';
    return { name: francCode, flag: flag, iso6391: francCode.length === 2 ? francCode : null };
  }

  const iso6391 = langData.iso6391;
  const flag = iso6391 && languageToFlagMap[iso6391] ? languageToFlagMap[iso6391] : '🏳️';

  return {
    name: langData.name,
    flag: flag,
    iso6391: iso6391
  };
}
