import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Mic, Square } from 'lucide-react';

const MessageInput = ({ onSendMessage, isLoading, disabled }) => {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isLoading && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [message]);

  const quickActions = [
    "Summarize this data",
    "Show me key statistics", 
    "Create a visualization",
    "Find correlations",
    "Identify outliers"
  ];

  return (
    <div className="message-input-container">
      {message === '' && (
        <div className="quick-actions">
          {quickActions.map((action, index) => (
            <button
              key={index}
              className="quick-action"
              onClick={() => setMessage(action)}
              disabled={disabled}
            >
              {action}
            </button>
          ))}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="message-input-form">
        <div className="input-wrapper">
          <button 
            type="button" 
            className="input-action"
            disabled={disabled}
            title="Attach file"
          >
            <Paperclip size={18} />
          </button>
          
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={disabled ? "Upload a file to start chatting..." : "Ask me anything about your data..."}
            disabled={disabled || isLoading}
            className="message-textarea"
            rows={1}
          />
          
          <div className="input-actions">
            <button
              type="button"
              className={`input-action voice-action ${isRecording ? 'recording' : ''}`}
              onClick={() => setIsRecording(!isRecording)}
              disabled={disabled}
              title={isRecording ? "Stop recording" : "Voice input"}
            >
                            {isRecording ? <Square size={18} /> : <Mic size={18} />}
            </button>
            
            <button
              type="submit"
              className={`send-button ${message.trim() ? 'active' : ''}`}
              disabled={!message.trim() || isLoading || disabled}
              title="Send message"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default MessageInput;

