const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const OpenAI = require('openai');
const router = express.Router();

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = process.env.UPLOAD_PATH || './uploads';
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024 // 10MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// Text Generation
router.post('/generate-text', async (req, res) => {
  try {
    const { prompt, model = 'gpt-3.5-turbo', maxTokens = 500, temperature = 0.7 } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const completion = await openai.chat.completions.create({
      model: model,
      messages: [
        {
          role: "system",
          content: "You are a helpful AI assistant that provides clear, accurate, and engaging responses."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: maxTokens,
      temperature: temperature,
    });

    res.json({
      success: true,
      text: completion.choices[0].message.content,
      usage: completion.usage
    });

  } catch (error) {
    console.error('Text generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate text',
      message: error.message 
    });
  }
});

// Code Generation
router.post('/generate-code', async (req, res) => {
  try {
    const { prompt, language = 'javascript', model = 'gpt-3.5-turbo' } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const systemPrompt = `You are an expert ${language} developer. Generate clean, well-commented, and efficient code based on the user's request. Always include comments explaining the code logic.`;

    const completion = await openai.chat.completions.create({
      model: model,
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 2000,
      temperature: 0.3,
    });

    res.json({
      success: true,
      code: completion.choices[0].message.content,
      language: language,
      usage: completion.usage
    });

  } catch (error) {
    console.error('Code generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate code',
      message: error.message 
    });
  }
});

// Image Analysis
router.post('/analyze-image', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Image file is required' });
    }

    const imagePath = req.file.path;
    const imageBuffer = fs.readFileSync(imagePath);

    const response = await openai.chat.completions.create({
      model: "gpt-4-vision-preview",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Please analyze this image in detail. Describe what you see, identify objects, people, text, colors, and any other relevant details. Be thorough and specific."
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/${path.extname(req.file.originalname).slice(1)};base64,${imageBuffer.toString('base64')}`
              }
            }
          ]
        }
      ],
      max_tokens: 1000,
    });

    // Clean up uploaded file
    fs.unlinkSync(imagePath);

    res.json({
      success: true,
      analysis: response.choices[0].message.content,
      usage: response.usage
    });

  } catch (error) {
    console.error('Image analysis error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze image',
      message: error.message 
    });
  }
});

// Image Generation
router.post('/generate-image', async (req, res) => {
  try {
    const { prompt, size = '1024x1024', quality = 'standard', style = 'vivid' } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: prompt,
      n: 1,
      size: size,
      quality: quality,
      style: style,
    });

    res.json({
      success: true,
      imageUrl: response.data[0].url,
      revisedPrompt: response.data[0].revised_prompt
    });

  } catch (error) {
    console.error('Image generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate image',
      message: error.message 
    });
  }
});

// Text Summarization
router.post('/summarize', async (req, res) => {
  try {
    const { text, maxLength = 200, model = 'gpt-3.5-turbo' } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    const prompt = `Please summarize the following text in ${maxLength} words or less, maintaining the key points and main ideas:\n\n${text}`;

    const completion = await openai.chat.completions.create({
      model: model,
      messages: [
        {
          role: "system",
          content: "You are an expert at creating concise, accurate summaries that capture the essential information."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 500,
      temperature: 0.3,
    });

    res.json({
      success: true,
      summary: completion.choices[0].message.content,
      originalLength: text.length,
      summaryLength: completion.choices[0].message.content.length,
      usage: completion.usage
    });

  } catch (error) {
    console.error('Summarization error:', error);
    res.status(500).json({ 
      error: 'Failed to summarize text',
      message: error.message 
    });
  }
});

// Language Translation
router.post('/translate', async (req, res) => {
  try {
    const { text, targetLanguage, sourceLanguage = 'auto', model = 'gpt-3.5-turbo' } = req.body;

    if (!text || !targetLanguage) {
      return res.status(400).json({ error: 'Text and target language are required' });
    }

    const prompt = `Translate the following text to ${targetLanguage}${sourceLanguage !== 'auto' ? ` from ${sourceLanguage}` : ''}. Maintain the original meaning, tone, and style:\n\n${text}`;

    const completion = await openai.chat.completions.create({
      model: model,
      messages: [
        {
          role: "system",
          content: "You are a professional translator. Provide accurate, natural-sounding translations that preserve the original meaning and style."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 1000,
      temperature: 0.3,
    });

    res.json({
      success: true,
      translation: completion.choices[0].message.content,
      sourceLanguage: sourceLanguage,
      targetLanguage: targetLanguage,
      usage: completion.usage
    });

  } catch (error) {
    console.error('Translation error:', error);
    res.status(500).json({ 
      error: 'Failed to translate text',
      message: error.message 
    });
  }
});

// Sentiment Analysis
router.post('/sentiment-analysis', async (req, res) => {
  try {
    const { text, model = 'gpt-3.5-turbo' } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    const prompt = `Analyze the sentiment of the following text. Provide a detailed analysis including:
1. Overall sentiment (positive, negative, neutral, or mixed)
2. Sentiment score (0-100, where 0 is very negative and 100 is very positive)
3. Key emotions detected
4. Confidence level in the analysis
5. Brief explanation of your reasoning

Text: "${text}"`;

    const completion = await openai.chat.completions.create({
      model: model,
      messages: [
        {
          role: "system",
          content: "You are an expert in sentiment analysis and emotional intelligence."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 500,
      temperature: 0.3,
    });

    res.json({
      success: true,
      analysis: completion.choices[0].message.content,
      usage: completion.usage
    });

  } catch (error) {
    console.error('Sentiment analysis error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze sentiment',
      message: error.message 
    });
  }
});

// Grammar and Style Check
router.post('/grammar-check', async (req, res) => {
  try {
    const { text, model = 'gpt-3.5-turbo' } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    const prompt = `Please check the grammar, spelling, and style of the following text. Provide:
1. Corrected version of the text
2. List of errors found (grammar, spelling, punctuation)
3. Suggestions for improvement
4. Overall writing quality assessment

Text: "${text}"`;

    const completion = await openai.chat.completions.create({
      model: model,
      messages: [
        {
          role: "system",
          content: "You are an expert English language editor and writing coach."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 1000,
      temperature: 0.3,
    });

    res.json({
      success: true,
      corrections: completion.choices[0].message.content,
      usage: completion.usage
    });

  } catch (error) {
    console.error('Grammar check error:', error);
    res.status(500).json({ 
      error: 'Failed to check grammar',
      message: error.message 
    });
  }
});

module.exports = router; 