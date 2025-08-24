import React from 'react';
import { Link } from 'react-router-dom';

const TranslationPage = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <Link to="/ai-tool" style={{ color: 'white', textDecoration: 'none' }}>
        ← Back to AI Tools
      </Link>
      <h1>🌍 Language Translation</h1>
      <p>Coming Soon! This feature will allow you to translate text between multiple languages.</p>
    </div>
  );
};

export default TranslationPage; 