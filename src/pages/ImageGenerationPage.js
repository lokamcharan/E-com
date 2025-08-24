import React from 'react';
import { Link } from 'react-router-dom';

const ImageGenerationPage = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <Link to="/ai-tool" style={{ color: 'white', textDecoration: 'none' }}>
        ← Back to AI Tools
      </Link>
      <h1>🎨 Image Generation</h1>
      <p>Coming Soon! This feature will allow you to create stunning images from text descriptions.</p>
    </div>
  );
};

export default ImageGenerationPage; 