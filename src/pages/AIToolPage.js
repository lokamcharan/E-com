import React from 'react';
import { Link } from 'react-router-dom';
import './AIToolPage.css';

const AIToolPage = () => {
  const aiFeatures = [
    {
      id: 'text-generation',
      title: 'Text Generation',
      description: 'Generate creative and informative text content using AI',
      icon: '✍️',
      color: '#4CAF50',
      path: '/ai-tool/text-generation'
    },
    {
      id: 'code-generation',
      title: 'Code Generation',
      description: 'Generate code in multiple programming languages',
      icon: '💻',
      color: '#2196F3',
      path: '/ai-tool/code-generation'
    },
    {
      id: 'image-analysis',
      title: 'Image Analysis',
      description: 'Analyze images and extract detailed descriptions',
      icon: '🔍',
      color: '#FF9800',
      path: '/ai-tool/image-analysis'
    },
    {
      id: 'image-generation',
      title: 'Image Generation',
      description: 'Create stunning images from text descriptions',
      icon: '🎨',
      color: '#9C27B0',
      path: '/ai-tool/image-generation'
    },
    {
      id: 'summarization',
      title: 'Text Summarization',
      description: 'Summarize long texts while preserving key information',
      icon: '📝',
      color: '#607D8B',
      path: '/ai-tool/summarization'
    },
    {
      id: 'translation',
      title: 'Language Translation',
      description: 'Translate text between multiple languages',
      icon: '🌍',
      color: '#00BCD4',
      path: '/ai-tool/translation'
    },
    {
      id: 'sentiment-analysis',
      title: 'Sentiment Analysis',
      description: 'Analyze the emotional tone of text content',
      icon: '😊',
      color: '#E91E63',
      path: '/ai-tool/sentiment-analysis'
    },
    {
      id: 'grammar-check',
      title: 'Grammar & Style Check',
      description: 'Improve writing quality with AI-powered editing',
      icon: '✏️',
      color: '#795548',
      path: '/ai-tool/grammar-check'
    },
    {
      id: 'chat',
      title: 'AI Chat',
      description: 'Interactive AI chat with conversation history',
      icon: '💬',
      color: '#3F51B5',
      path: '/ai-tool/chat'
    }
  ];

  return (
    <div className="ai-tool-page">
      <div className="ai-tool-header">
        <h1>🤖 AI Tool Dashboard</h1>
        <p>Explore powerful AI features to enhance your productivity and creativity</p>
      </div>

      <div className="ai-features-grid">
        {aiFeatures.map((feature) => (
          <Link 
            key={feature.id} 
            to={feature.path} 
            className="ai-feature-card"
            style={{ '--card-color': feature.color }}
          >
            <div className="feature-icon" style={{ backgroundColor: feature.color }}>
              <span>{feature.icon}</span>
            </div>
            <div className="feature-content">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
            <div className="feature-arrow">
              <span>→</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="ai-tool-stats">
        <div className="stats-card">
          <h3>🚀 Quick Start</h3>
          <p>Choose any AI feature above to get started. Each tool is designed to be intuitive and powerful.</p>
        </div>
        
        <div className="stats-card">
          <h3>💡 Tips</h3>
          <ul>
            <li>Be specific in your prompts for better results</li>
            <li>Use the chat feature for interactive AI assistance</li>
            <li>Combine multiple tools for comprehensive workflows</li>
            <li>Save your favorite results for future reference</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AIToolPage; 