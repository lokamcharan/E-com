# 🤖 AI Tool - React & Node.js Application

A comprehensive AI-powered application built with React frontend and Node.js backend, featuring multiple AI capabilities including text generation, image analysis, code generation, and real-time chat.

## 🌟 Features

### AI Capabilities
- **Text Generation** - Create creative and informative content
- **Code Generation** - Generate code in multiple programming languages
- **Image Analysis** - Analyze images and extract detailed descriptions
- **Image Generation** - Create stunning images from text descriptions
- **Text Summarization** - Summarize long texts while preserving key information
- **Language Translation** - Translate text between multiple languages
- **Sentiment Analysis** - Analyze the emotional tone of text content
- **Grammar & Style Check** - Improve writing quality with AI-powered editing
- **Real-time Chat** - Interactive AI chat with conversation history

### Technical Features
- **Modern UI/UX** - Beautiful, responsive design with smooth animations
- **User Authentication** - Secure JWT-based authentication system
- **Usage Tracking** - Monitor AI feature usage per user
- **File Upload** - Support for image uploads and analysis
- **Real-time Processing** - Fast and efficient AI responses
- **Error Handling** - Comprehensive error handling and user feedback
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd ecom
   ```

2. **Install frontend dependencies:**
   ```bash
   npm install
   ```

3. **Install backend dependencies:**
   ```bash
   cd server
   npm install
   ```

4. **Set up environment variables:**
   
   Create `.env` file in the `server` directory:
   ```env
   PORT=5000
   NODE_ENV=development
   OPENAI_API_KEY=your_openai_api_key_here
   JWT_SECRET=your_jwt_secret_here
   JWT_EXPIRES_IN=7d
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   MAX_FILE_SIZE=10485760
   UPLOAD_PATH=./uploads
   ```

5. **Start the backend server:**
   ```bash
   cd server
   npm run dev
   ```

6. **Start the frontend application:**
   ```bash
   # In a new terminal, from the root directory
   npm start
   ```

7. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - AI Tools: http://localhost:3000/ai-tool

## 📁 Project Structure

```
ecom/
├── src/                          # React frontend
│   ├── components/               # Reusable UI components
│   ├── pages/                    # Page components
│   │   ├── AIToolPage.js         # Main AI tools dashboard
│   │   ├── TextGenerationPage.js # Text generation feature
│   │   └── ...                   # Other AI feature pages
│   ├── services/                 # API services
│   │   └── aiService.js          # AI API integration
│   ├── context/                  # React context providers
│   └── styles/                   # Global styles
├── server/                       # Node.js backend
│   ├── routes/                   # API routes
│   │   ├── ai.js                 # AI feature endpoints
│   │   ├── auth.js               # Authentication endpoints
│   │   └── chat.js               # Chat functionality
│   ├── uploads/                  # File upload directory
│   ├── server.js                 # Main server file
│   └── package.json              # Backend dependencies
└── package.json                  # Frontend dependencies
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `GET /api/auth/usage` - Get usage statistics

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
- `GET /api/chat/export/:id` - Export conversation as text file

## 🎨 UI/UX Features

### Design System
- **Modern Gradient Backgrounds** - Beautiful purple-blue gradients
- **Glass Morphism** - Translucent cards with backdrop blur
- **Smooth Animations** - Hover effects and transitions
- **Responsive Grid Layouts** - Adaptive design for all screen sizes
- **Interactive Elements** - Engaging buttons and form controls

### User Experience
- **Intuitive Navigation** - Easy-to-use interface
- **Real-time Feedback** - Loading states and progress indicators
- **Error Handling** - Clear error messages and recovery options
- **Accessibility** - Keyboard navigation and screen reader support
- **Mobile-First** - Optimized for mobile devices

## 🔒 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcrypt for password security
- **Rate Limiting** - Prevent API abuse
- **Input Validation** - Sanitize user inputs
- **CORS Protection** - Cross-origin resource sharing
- **Helmet.js** - Security headers
- **File Upload Restrictions** - Secure file handling

## 🛠️ Development

### Adding New AI Features

1. **Backend:**
   - Add new route in `server/routes/ai.js`
   - Implement the AI logic using OpenAI API
   - Add proper error handling and validation

2. **Frontend:**
   - Create new page component in `src/pages/`
   - Add route in `src/App.js`
   - Update the AI service in `src/services/aiService.js`
   - Add navigation link in `src/pages/AIToolPage.js`

### Code Style
- Use functional components with hooks
- Follow React best practices
- Implement proper error handling
- Add loading states for better UX
- Use consistent naming conventions

## 🚀 Deployment

### Frontend Deployment
```bash
npm run build
# Deploy the build folder to your hosting service
```

### Backend Deployment
```bash
cd server
npm start
# Deploy to your server or cloud platform
```

### Environment Variables for Production
```env
NODE_ENV=production
OPENAI_API_KEY=your_production_openai_key
JWT_SECRET=your_strong_jwt_secret
CORS_ORIGIN=https://yourdomain.com
```

## 📊 Performance Optimization

- **Code Splitting** - Lazy load components
- **Image Optimization** - Compress and optimize images
- **Caching** - Implement proper caching strategies
- **Bundle Optimization** - Minimize bundle size
- **API Optimization** - Efficient API calls and responses

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for providing the AI APIs
- React team for the amazing framework
- Node.js community for the robust backend platform
- All contributors and users of this project

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the documentation
- Contact the development team

---

**Happy coding! 🚀**
