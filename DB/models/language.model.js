import mongoose from 'mongoose';

const languageSchema = new mongoose.Schema({
  originalText: {
    type: String,
    required: true,
    trim: true,
  },
  languageCode: {
    type: String, 
    required: true,
  },
  languageName: {
    type: String, 
    required: true,
  },
  flag: {
    type: String, 
    default: '🏳️'
  },
  
}, { timestamps: true });

export default mongoose.model('Language', languageSchema);
