import express from 'express';
import * as languageController from './language.controller.js';

const router = express.Router();

router.post('/detect', languageController.detectLanguage);


export default router;
