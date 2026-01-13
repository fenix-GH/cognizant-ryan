import React from 'react';
import './Header.css';

function Header({ onClear, messageCount }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1>AI Chat Assistant</h1>
          <span className="message-count">
            {messageCount > 0 && `${messageCount} message${messageCount !== 1 ? 's' : ''}`}
          </span>
        </div>
        {messageCount > 0 && (
          <button className="clear-button" onClick={onClear} aria-label="Clear chat history">
            Clear History
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;
