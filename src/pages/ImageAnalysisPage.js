import React from 'react';
import { Link } from 'react-router-dom';

const ImageAnalysisPage = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <Link to="/ai-tool" style={{ color: 'white', textDecoration: 'none' }}>
        ← Back to AI Tools
      </Link>
      <h1>🔍 Image Analysis</h1>
      <p>Coming Soon! This feature will allow you to analyze images and extract detailed descriptions.</p>
    </div>
  );
};

export default ImageAnalysisPage; 