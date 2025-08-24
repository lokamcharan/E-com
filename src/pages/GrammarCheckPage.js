import React from 'react';
import { Link } from 'react-router-dom';

const GrammarCheckPage = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <Link to="/ai-tool" style={{ color: 'white', textDecoration: 'none' }}>
        ← Back to AI Tools
      </Link>
      <h1>✏️ Grammar & Style Check</h1>
      <p>Coming Soon! This feature will allow you to improve writing quality with AI-powered editing.</p>
    </div>
  );
};

export default GrammarCheckPage; 