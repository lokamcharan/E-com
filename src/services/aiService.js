const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class AIService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Get auth token from localStorage
  getAuthToken() {
    return localStorage.getItem('token');
  }

  // Set auth token in localStorage
  setAuthToken(token) {
    localStorage.setItem('token', token);
  }

  // Remove auth token from localStorage
  removeAuthToken() {
    localStorage.removeItem('token');
  }

  // Generic API request method
  async makeRequest(endpoint, options = {}) {
    const token = this.getAuthToken();
    
    const defaultHeaders = {
      'Content-Type': 'application/json',
    };

    if (token) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
    }

    const config = {
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication methods
  async register(userData) {
    return this.makeRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials) {
    const response = await this.makeRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    if (response.token) {
      this.setAuthToken(response.token);
    }
    
    return response;
  }

  async getProfile() {
    return this.makeRequest('/auth/profile');
  }

  async updateProfile(profileData) {
    return this.makeRequest('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  async getUsage() {
    return this.makeRequest('/auth/usage');
  }

  // AI Feature methods
  async generateText(prompt, options = {}) {
    return this.makeRequest('/ai/generate-text', {
      method: 'POST',
      body: JSON.stringify({
        prompt,
        model: options.model || 'gpt-3.5-turbo',
        maxTokens: options.maxTokens || 500,
        temperature: options.temperature || 0.7,
      }),
    });
  }

  async generateCode(prompt, options = {}) {
    return this.makeRequest('/ai/generate-code', {
      method: 'POST',
      body: JSON.stringify({
        prompt,
        language: options.language || 'javascript',
        model: options.model || 'gpt-3.5-turbo',
      }),
    });
  }

  async analyzeImage(imageFile) {
    const formData = new FormData();
    formData.append('image', imageFile);

    return this.makeRequest('/ai/analyze-image', {
      method: 'POST',
      headers: {}, // Let browser set Content-Type for FormData
      body: formData,
    });
  }

  async generateImage(prompt, options = {}) {
    return this.makeRequest('/ai/generate-image', {
      method: 'POST',
      body: JSON.stringify({
        prompt,
        size: options.size || '1024x1024',
        quality: options.quality || 'standard',
        style: options.style || 'vivid',
      }),
    });
  }

  async summarizeText(text, options = {}) {
    return this.makeRequest('/ai/summarize', {
      method: 'POST',
      body: JSON.stringify({
        text,
        maxLength: options.maxLength || 200,
        model: options.model || 'gpt-3.5-turbo',
      }),
    });
  }

  async translateText(text, targetLanguage, options = {}) {
    return this.makeRequest('/ai/translate', {
      method: 'POST',
      body: JSON.stringify({
        text,
        targetLanguage,
        sourceLanguage: options.sourceLanguage || 'auto',
        model: options.model || 'gpt-3.5-turbo',
      }),
    });
  }

  async analyzeSentiment(text, options = {}) {
    return this.makeRequest('/ai/sentiment-analysis', {
      method: 'POST',
      body: JSON.stringify({
        text,
        model: options.model || 'gpt-3.5-turbo',
      }),
    });
  }

  async checkGrammar(text, options = {}) {
    return this.makeRequest('/ai/grammar-check', {
      method: 'POST',
      body: JSON.stringify({
        text,
        model: options.model || 'gpt-3.5-turbo',
      }),
    });
  }

  // Chat methods
  async startConversation(userId) {
    return this.makeRequest('/chat/start', {
      method: 'POST',
      body: JSON.stringify({ userId }),
    });
  }

  async sendMessage(conversationId, message, options = {}) {
    return this.makeRequest('/chat/message', {
      method: 'POST',
      body: JSON.stringify({
        conversationId,
        message,
        model: options.model || 'gpt-3.5-turbo',
      }),
    });
  }

  async getConversation(conversationId) {
    return this.makeRequest(`/chat/conversation/${conversationId}`);
  }

  async getConversations(userId) {
    return this.makeRequest(`/chat/conversations/${userId}`);
  }

  async deleteConversation(conversationId) {
    return this.makeRequest(`/chat/conversation/${conversationId}`, {
      method: 'DELETE',
    });
  }

  async clearConversations(userId) {
    return this.makeRequest(`/chat/conversations/${userId}`, {
      method: 'DELETE',
    });
  }

  async exportConversation(conversationId) {
    const token = this.getAuthToken();
    
    const response = await fetch(`${this.baseURL}/chat/export/${conversationId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `conversation-${conversationId}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }

  // Health check
  async healthCheck() {
    return this.makeRequest('/health');
  }

  // Logout
  logout() {
    this.removeAuthToken();
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.getAuthToken();
  }
}

// Create and export a singleton instance
const aiService = new AIService();
export default aiService; 