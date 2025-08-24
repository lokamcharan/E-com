import React from 'react';
import { Link } from 'react-router-dom';

const SummarizationPage = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <Link to="/ai-tool" style={{ color: 'white', textDecoration: 'none' }}>
        ← Back to AI Tools
      </Link>
      <h1>📝 Text Summarization</h1>
      <p>Coming Soon! This feature will allow you to summarize long texts while preserving key information.</p>
    </div>
  );
};

export default SummarizationPage; 