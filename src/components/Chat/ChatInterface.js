import React, { useState } from 'react';

const ChatInterface = ({ fileId, dataContext }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // Mock AI response
    setTimeout(() => {
      const aiMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: `I understand you're asking: "${inputMessage}". Here's what I found in your data: This is a sample response showing analysis results.`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '500px', 
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '20px'
    }}>
      <h2>Chat Analysis</h2>
      <p>File ID: {fileId}</p>
      
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        border: '1px solid #eee', 
        padding: '10px',
        marginBottom: '10px'
      }}>
        {messages.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#666', padding: '20px' }}>
            <p>👋 Welcome! Ask me anything about your data.</p>
            <p>Try: "What are the main trends in this data?"</p>
          </div>
        ) : (
          messages.map(message => (
            <div 
              key={message.id} 
              style={{ 
                marginBottom: '10px',
                padding: '10px',
                backgroundColor: message.type === 'user' ? '#e3f2fd' : '#f5f5f5',
                borderRadius: '8px',
                alignSelf: message.type === 'user' ? 'flex-end' : 'flex-start'
              }}
            >
              <strong>{message.type === 'user' ? 'You' : 'AI'}:</strong>
              <p style={{ margin: '5px 0 0 0' }}>{message.content}</p>
            </div>
          ))
        )}
        
        {isLoading && (
          <div style={{ padding: '10px', fontStyle: 'italic', color: '#666' }}>
            AI is thinking...
          </div>
        )}
      </div>
      
      <div style={{ display: 'flex', gap: '10px' }}>
        <textarea
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask about your data..."
          style={{ 
            flex: 1, 
            padding: '10px', 
            border: '1px solid #ddd',
            borderRadius: '4px',
            resize: 'none',
            height: '60px'
          }}
          disabled={isLoading}
        />
        <button 
          onClick={handleSendMessage}
          disabled={!inputMessage.trim() || isLoading}
          style={{
            padding: '10px 20px',
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
 
};

export default ChatInterface;
