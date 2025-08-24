import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import aiService from '../services/aiService';
import './TextGenerationPage.css';

const TextGenerationPage = () => {
  const [prompt, setPrompt] = useState('');
  const [generatedText, setGeneratedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [settings, setSettings] = useState({
    model: 'gpt-3.5-turbo',
    maxTokens: 500,
    temperature: 0.7
  });

  const modelOptions = [
    { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo (Fast & Cost-effective)' },
    { value: 'gpt-4', label: 'GPT-4 (More Creative & Accurate)' },
    { value: 'gpt-4-turbo', label: 'GPT-4 Turbo (Latest & Most Capable)' }
  ];

  const examplePrompts = [
    "Write a short story about a robot learning to paint",
    "Create a persuasive essay about renewable energy",
    "Generate a product description for a smart watch",
    "Write a blog post about healthy eating habits",
    "Create a creative poem about the ocean",
    "Generate a professional email template for job applications"
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }

    setIsLoading(true);
    setError('');
    setGeneratedText('');

    try {
      const response = await aiService.generateText(prompt, settings);
      setGeneratedText(response.text);
    } catch (err) {
      setError(err.message || 'Failed to generate text');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExampleClick = (examplePrompt) => {
    setPrompt(examplePrompt);
  };

  const handleCopyToClipboard = () => {
    if (generatedText) {
      navigator.clipboard.writeText(generatedText);
      // You could add a toast notification here
    }
  };

  const handleSaveToFile = () => {
    if (generatedText) {
      const blob = new Blob([generatedText], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'generated-text.txt';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    }
  };

  return (
    <div className="text-generation-page">
      <div className="page-header">
        <Link to="/ai-tool" className="back-button">
          ← Back to AI Tools
        </Link>
        <h1>✍️ Text Generation</h1>
        <p>Generate creative and informative text content using AI</p>
      </div>

      <div className="content-grid">
        <div className="input-section">
          <div className="input-card">
            <h3>Prompt</h3>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter your prompt here... Describe what kind of text you want to generate"
              rows={6}
              className="prompt-input"
            />
            
            <div className="example-prompts">
              <h4>Example Prompts:</h4>
              <div className="prompt-chips">
                {examplePrompts.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => handleExampleClick(example)}
                    className="prompt-chip"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>

            <div className="settings-section">
              <h4>Settings</h4>
              <div className="setting-group">
                <label>Model:</label>
                <select
                  value={settings.model}
                  onChange={(e) => setSettings({ ...settings, model: e.target.value })}
                >
                  {modelOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="setting-group">
                <label>Max Tokens: {settings.maxTokens}</label>
                <input
                  type="range"
                  min="100"
                  max="2000"
                  value={settings.maxTokens}
                  onChange={(e) => setSettings({ ...settings, maxTokens: parseInt(e.target.value) })}
                  className="slider"
                />
              </div>

              <div className="setting-group">
                <label>Creativity: {settings.temperature}</label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={settings.temperature}
                  onChange={(e) => setSettings({ ...settings, temperature: parseFloat(e.target.value) })}
                  className="slider"
                />
                <div className="slider-labels">
                  <span>Focused</span>
                  <span>Creative</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading || !prompt.trim()}
              className="generate-button"
            >
              {isLoading ? 'Generating...' : 'Generate Text'}
            </button>

            {error && <div className="error-message">{error}</div>}
          </div>
        </div>

        <div className="output-section">
          <div className="output-card">
            <div className="output-header">
              <h3>Generated Text</h3>
              {generatedText && (
                <div className="output-actions">
                  <button onClick={handleCopyToClipboard} className="action-button">
                    📋 Copy
                  </button>
                  <button onClick={handleSaveToFile} className="action-button">
                    💾 Save
                  </button>
                </div>
              )}
            </div>

            <div className="output-content">
              {isLoading ? (
                <div className="loading-state">
                  <div className="loading-spinner"></div>
                  <p>Generating your text...</p>
                </div>
              ) : generatedText ? (
                <div className="generated-text">
                  {generatedText.split('\n').map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">✍️</div>
                  <p>Your generated text will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="tips-section">
        <h3>💡 Tips for Better Results</h3>
        <div className="tips-grid">
          <div className="tip-card">
            <h4>Be Specific</h4>
            <p>Provide clear, detailed instructions about what you want to generate.</p>
          </div>
          <div className="tip-card">
            <h4>Set the Tone</h4>
            <p>Mention the desired tone (formal, casual, creative, professional).</p>
          </div>
          <div className="tip-card">
            <h4>Include Context</h4>
            <p>Give background information to help the AI understand your needs.</p>
          </div>
          <div className="tip-card">
            <h4>Adjust Settings</h4>
            <p>Use higher temperature for creativity, lower for consistency.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextGenerationPage; 