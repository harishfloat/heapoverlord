import React, { useState } from 'react';
import { Copy, ThumbsUp, ThumbsDown, BarChart3, Code } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';

const ChatMessage = ({ message }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatContent = (content) => {
    // Check if content contains code blocks
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = codeBlockRegex.exec(content)) !== null) {
      // Add text before code block
      if (match.index > lastIndex) {
        parts.push({
          type: 'text',
          content: content.slice(lastIndex, match.index)
        });
      }

      // Add code block
      parts.push({
        type: 'code',
        language: match[1] || 'text',
        content: match[2].trim()
      });

      lastIndex = match.index + match[0].length;
    }

    // Add remaining text
    if (lastIndex < content.length) {
      parts.push({
        type: 'text',
        content: content.slice(lastIndex)
      });
    }

    return parts.length > 0 ? parts : [{ type: 'text', content }];
  };

  const renderContent = () => {
    const parts = formatContent(message.content);
    
    return parts.map((part, index) => {
      if (part.type === 'code') {
        return (
          <div key={index} className="code-block">
            <div className="code-header">
              <span className="code-language">{part.language}</span>
              <button className="code-copy" onClick={() => navigator.clipboard.writeText(part.content)}>
                <Code size={14} />
                Copy
              </button>
            </div>
            <SyntaxHighlighter
              language={part.language}
              style={tomorrow}
              customStyle={{
                margin: 0,
                borderRadius: '0 0 8px 8px',
                fontSize: '14px'
              }}
            >
              {part.content}
            </SyntaxHighlighter>
          </div>
        );
      }
      
      return (
        <div key={index} className="message-text">
          {part.content.split('\n').map((line, lineIndex) => (
            <p key={lineIndex}>{line}</p>
          ))}
        </div>
      );
    });
  };

  return (
    <div className={`message ${message.type}`}>
      <div className="message-avatar">
        {message.type === 'user' ? (
          <div className="avatar-user">You</div>
        ) : (
          <div className="avatar-ai">AI</div>
        )}
      </div>
      
      <div className="message-content">
        {renderContent()}
        
        {message.data && (
          <div className="message-data">
            <div className="data-preview">
              <BarChart3 size={16} />
              <span>Data analysis result available</span>
            </div>
          </div>
        )}
        
        <div className="message-timestamp">
          {message.timestamp?.toLocaleTimeString()}
        </div>
      </div>

      {message.type === 'assistant' && (
        <div className="message-actions">
          <button 
            className={`action-btn ${copied ? 'copied' : ''}`}
            onClick={handleCopy}
            title="Copy message"
          >
            <Copy size={14} />
          </button>
          <button className="action-btn" title="Good response">
            <ThumbsUp size={14} />
          </button>
          <button className="action-btn" title="Poor response">
            <ThumbsDown size={14} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
