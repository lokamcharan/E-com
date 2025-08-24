# AI Tool Backend

A comprehensive Node.js backend for an AI-powered application with multiple AI features including text generation, image analysis, code generation, and real-time chat.

## Features

- 🤖 **Text Generation** - Generate creative and informative text using OpenAI GPT models
- 💻 **Code Generation** - Generate code in multiple programming languages
- 🖼️ **Image Analysis** - Analyze images and extract detailed descriptions
- 🎨 **Image Generation** - Create images from text descriptions using DALL-E
- 📝 **Text Summarization** - Summarize long texts while preserving key information
- 🌍 **Language Translation** - Translate text between multiple languages
- 😊 **Sentiment Analysis** - Analyze the emotional tone of text
- ✍️ **Grammar & Style Check** - Improve writing quality with AI-powered editing
- 💬 **Real-time Chat** - Interactive AI chat with conversation history
- 🔐 **User Authentication** - Secure user registration and login with JWT
- 📊 **Usage Tracking** - Monitor AI feature usage per user

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key

## Installation

1. **Clone the repository and navigate to the server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file and add your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   OPENAI_API_KEY=your_openai_api_key_here
   JWT_SECRET=your_jwt_secret_here
   ```

4. **Start the server:**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires auth)
- `PUT /api/auth/profile` - Update user profile (requires auth)
- `GET /api/auth/usage` - Get usage statistics (requires auth)

### AI Features
- `POST /api/ai/generate-text` - Generate text content
- `POST /api/ai/generate-code` - Generate code
- `POST /api/ai/analyze-image` - Analyze uploaded images
- `POST /api/ai/generate-image` - Generate images from text
- `POST /api/ai/summarize` - Summarize text
- `POST /api/ai/translate` - Translate text
- `POST /api/ai/sentiment-analysis` - Analyze text sentiment
- `POST /api/ai/grammar-check` - Check grammar and style

### Chat
- `POST /api/chat/start` - Start a new conversation
- `POST /api/chat/message` - Send a message in conversation
- `GET /api/chat/conversation/:id` - Get conversation history
- `GET /api/chat/conversations/:userId` - Get all user conversations
- `DELETE /api/chat/conversation/:id` - Delete a conversation
- `DELETE /api/chat/conversations/:userId` - Clear all user conversations
- `GET /api/chat/export/:id` - Export conversation as text file

### Health Check
- `GET /api/health` - Server health status

## API Usage Examples

### Text Generation
```javascript
const response = await fetch('/api/ai/generate-text', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    prompt: "Write a short story about a robot learning to paint",
    model: "gpt-3.5-turbo",
    maxTokens: 500,
    temperature: 0.7
  })
});
```

### Image Analysis
```javascript
const formData = new FormData();
formData.append('image', imageFile);

const response = await fetch('/api/ai/analyze-image', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  },
  body: formData
});
```

### Chat Message
```javascript
const response = await fetch('/api/chat/message', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    conversationId: "1234567890",
    message: "What is artificial intelligence?",
    model: "gpt-3.5-turbo"
  })
});
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment mode | development |
| `OPENAI_API_KEY` | OpenAI API key | Required |
| `JWT_SECRET` | JWT signing secret | Required |
| `JWT_EXPIRES_IN` | JWT expiration time | 7d |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | 900000 (15 min) |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | 100 |
| `MAX_FILE_SIZE` | Max file upload size | 10485760 (10MB) |
| `UPLOAD_PATH` | File upload directory | ./uploads |

## Security Features

- **Helmet.js** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - Prevent abuse
- **JWT Authentication** - Secure user sessions
- **Input Validation** - Sanitize user inputs
- **File Upload Restrictions** - Secure file handling

## Error Handling

The API returns consistent error responses:

```json
{
  "error": "Error message",
  "message": "Detailed error description (development only)"
}
```

## Development

### Project Structure
```
server/
├── routes/
│   ├── ai.js          # AI feature endpoints
│   ├── auth.js        # Authentication endpoints
│   └── chat.js        # Chat functionality
├── uploads/           # File upload directory
├── server.js          # Main server file
├── package.json       # Dependencies
└── env.example        # Environment variables template
```

### Adding New Features

1. Create new route file in `routes/` directory
2. Add route import to `server.js`
3. Implement endpoint with proper error handling
4. Add authentication middleware if needed
5. Update documentation

## Production Deployment

1. Set `NODE_ENV=production`
2. Use a strong `JWT_SECRET`
3. Configure proper CORS origins
4. Set up a database for user data
5. Use environment variables for all sensitive data
6. Set up proper logging and monitoring
7. Configure SSL/TLS certificates

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details 