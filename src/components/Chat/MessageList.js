import React, { useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage';
import LoadingSpinner from '../Common/LoadingSpinner';

const MessageList = ({ messages, isLoading }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="message-list">
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
      
      {isLoading && (
        <div className="message assistant loading">
          <div className="message-avatar">
            <div className="avatar-ai">AI</div>
          </div>
          <div className="message-content">
            <LoadingSpinner size="small" />
            <span>Analyzing your data...</span>
          </div>
        </div>
      )}
      
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
