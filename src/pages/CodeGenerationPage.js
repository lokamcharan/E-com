import React from 'react';
import { Link } from 'react-router-dom';
import './CodeGenerationPage.css';

const CodeGenerationPage = () => {
  return (
    <div className="code-generation-page">
      <div className="page-header">
        <Link to="/ai-tool" className="back-button">
          ← Back to AI Tools
        </Link>
        <h1>💻 Code Generation</h1>
        <p>Generate code in multiple programming languages using AI</p>
      </div>

      <div className="content-grid">
        <div className="input-section">
          <div className="input-card">
            <h3>Coming Soon!</h3>
            <p>This feature is under development. The code generation page will allow you to:</p>
            <ul>
              <li>Generate code in multiple programming languages</li>
              <li>Create functions, classes, and complete applications</li>
              <li>Get code explanations and documentation</li>
              <li>Debug and optimize existing code</li>
            </ul>
          </div>
        </div>

        <div className="output-section">
          <div className="output-card">
            <h3>Features Preview</h3>
            <div className="feature-preview">
              <div className="preview-item">
                <h4>🔧 Multiple Languages</h4>
                <p>JavaScript, Python, Java, C++, and more</p>
              </div>
              <div className="preview-item">
                <h4>📝 Code Documentation</h4>
                <p>Automatic comments and explanations</p>
              </div>
              <div className="preview-item">
                <h4>🐛 Debugging Help</h4>
                <p>Identify and fix code issues</p>
              </div>
              <div className="preview-item">
                <h4>⚡ Optimization</h4>
                <p>Improve code performance and efficiency</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeGenerationPage; 