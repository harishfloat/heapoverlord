import { useState, useCallback } from 'react';

export const useChat = (fileId) => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(async (message, context = null) => {
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: message,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      // Mock AI response - replace with real API call later
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const aiMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: `I understand you're asking: "${message}". Here's what I found in your data: This is a sample response showing analysis results. Your dataset appears to contain interesting patterns.`,
        data: null,
        chartConfig: Math.random() > 0.5 ? { type: 'bar', suggested: true } : null,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
      return aiMessage;
    } catch (err) {
      setError(err.message);
      
      const errorMessage = {
        id: Date.now() + 1,
        type: 'error',
        content: 'Sorry, I encountered an error processing your message. Please try again.',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, errorMessage]);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [fileId]);

  const loadChatHistory = useCallback(async () => {
    if (!fileId) return;
    // Mock - in real app, load from API
    console.log('Loading chat history for:', fileId);
  }, [fileId]);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    loadChatHistory,
    clearMessages,
  };
};
