import languageModel from '../../../DB/models/language.model.js';
import { getLanguageInfo } from '../../utils/languageMapper.js';

export const detectLanguage = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === '') {
      return res.status(422).json({ error: 'Text is required' });
    }

    const aiApiUrl = process.env.AI_API_URL;
    
    if (!aiApiUrl) {
      return res.status(500).json({ success: false, msg: 'AI_API_URL is not configured in .env' });
    }

    let langCode = 'und';

    try {
      // Call the AI API to detect language
      const aiResponse = await fetch(aiApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });

      if (!aiResponse.ok) {
        const errorData = await aiResponse.json().catch(() => ({}));
        return res.status(aiResponse.status).json({ 
          success: false, 
          msg: errorData.error || 'Error from AI service' 
        });
      }

      const aiData = await aiResponse.json();
      // Vercel API returns { language: 'French', code: 'fr' }
      langCode = aiData.code || 'und';
      const detectedLanguageName = aiData.language || 'Unknown';

      // Get flag from mapper using the 2-letter code
      const langInfo = getLanguageInfo(langCode);

      const detection = new languageModel({
        originalText: text,
        languageCode: langCode,
        languageName: detectedLanguageName, // Use name from API
        flag: langInfo.flag,
      });

      await detection.save();

      return res.json({
        language: detectedLanguageName,
        code: langCode,
        flag: langInfo.flag,
      });

    } catch (err) {
      console.error('AI Service connection error:', err);
      return res.status(500).json({ success: false, msg: 'Failed to connect to AI service' });
    }

  } catch (error) {
    console.error('Detection Error:', error);
    res.status(500).json({ success: false, msg: 'Internal server error' });
  }
};


