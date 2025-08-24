import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import Header from './components/Header';

// AI Tool Pages
import AIToolPage from './pages/AIToolPage';
import TextGenerationPage from './pages/TextGenerationPage';
import CodeGenerationPage from './pages/CodeGenerationPage';
import ImageAnalysisPage from './pages/ImageAnalysisPage';
import ImageGenerationPage from './pages/ImageGenerationPage';
import SummarizationPage from './pages/SummarizationPage';
import TranslationPage from './pages/TranslationPage';
import SentimentAnalysisPage from './pages/SentimentAnalysisPage';
import GrammarCheckPage from './pages/GrammarCheckPage';
import ChatPage from './pages/ChatPage';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <div className="app">
            <Header />
            <main>
                          <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              
              {/* AI Tool Routes */}
              <Route path="/ai-tool" element={<AIToolPage />} />
              <Route path="/ai-tool/text-generation" element={<TextGenerationPage />} />
              <Route path="/ai-tool/code-generation" element={<CodeGenerationPage />} />
              <Route path="/ai-tool/image-analysis" element={<ImageAnalysisPage />} />
              <Route path="/ai-tool/image-generation" element={<ImageGenerationPage />} />
              <Route path="/ai-tool/summarization" element={<SummarizationPage />} />
              <Route path="/ai-tool/translation" element={<TranslationPage />} />
              <Route path="/ai-tool/sentiment-analysis" element={<SentimentAnalysisPage />} />
              <Route path="/ai-tool/grammar-check" element={<GrammarCheckPage />} />
              <Route path="/ai-tool/chat" element={<ChatPage />} />
            </Routes>
            </main>
          </div>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;