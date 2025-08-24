import React from 'react';
import { Link } from 'react-router-dom';

const ChatPage = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <Link to="/ai-tool" style={{ color: 'white', textDecoration: 'none' }}>
        ← Back to AI Tools
      </Link>
      <h1>💬 AI Chat</h1>
      <p>Coming Soon! This feature will allow you to have interactive AI chat with conversation history.</p>
    </div>
  );
};

export default ChatPage; 