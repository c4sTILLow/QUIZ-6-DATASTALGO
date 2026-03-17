import React, { useState, useRef, useEffect } from 'react';
import { Button, Form, Spinner } from 'react-bootstrap';
import '../styles/ChatBox.css';

const ChatBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! 👋 I'm the JunkSwift Assistant. Need help clearing out space? Ask me about our e-waste recycling, bulk furniture removal, or how to join our fleet of haulers!",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Manual fetch implementation
      const response = await fetch('/api/chat/message/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Assuming user info/token is in localStorage if required
          'Authorization': `Bearer ${localStorage.getItem('token')}` 
        },
        body: JSON.stringify({
          message: inputValue,
          context: 'You are the official AI assistant for JunkSwift, a professional junk removal and sustainable waste management platform. Help users with scheduling pickups, identifying recyclable materials (like e-waste and scrap metal), and explaining hauler subscriptions.',
        }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.detail || 'Server error');

      const botMessage = {
        id: messages.length + 2,
        text: data.reply || 'I apologize, I encountered an issue. Please try again.',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        id: messages.length + 2,
        text: "I'm having a bit of trouble connecting to the dispatch center. Please try again in a moment!",
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-box-container shadow-lg">
      {!isOpen && (
        <Button
          className="chat-toggle-btn rounded-circle"
          onClick={() => setIsOpen(true)}
          variant="success"
        >
          <span style={{ fontSize: '24px' }}>🚚</span>
        </Button>
      )}

      {isOpen && (
        <div className="chat-window border-0 rounded-4 overflow-hidden shadow-lg">
          {/* Header */}
          <div className="chat-header bg-success text-white p-3 d-flex justify-content-between align-items-center">
            <div>
              <h6 className="mb-0 fw-bold text-white">JunkSwift Support</h6>
              <small className="opacity-75">Fleet AI • Online</small>
            </div>
            <Button
              variant="link"
              className="text-white p-0 text-decoration-none"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </Button>
          </div>

          {/* Messages */}
          <div className="chat-messages p-3 bg-light" style={{ height: '350px', overflowY: 'auto' }}>
            {messages.map((message) => (
              <div key={message.id} className={`chat-message mb-3 ${message.sender}`}>
                <div className={`message-bubble p-2 rounded-3 ${message.sender === 'user' ? 'bg-success text-white ms-auto' : 'bg-white border text-dark'}`} style={{ maxWidth: '85%', width: 'fit-content' }}>
                  <p className="mb-1 small">{message.text}</p>
                  <div className="text-end" style={{ fontSize: '0.65rem', opacity: 0.7 }}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="chat-message bot mb-3">
                <div className="message-bubble p-3 bg-white border rounded-3" style={{ width: '60px' }}>
                  <Spinner animation="grow" size="sm" variant="success" className="me-1" />
                  <Spinner animation="grow" size="sm" variant="success" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="chat-footer p-2 bg-white border-top">
            <Form onSubmit={handleSendMessage} className="d-flex align-items-center">
              <Form.Control
                type="text"
                placeholder="Type a message..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isLoading}
                className="border-0 shadow-none py-2"
              />
              <Button
                type="submit"
                variant="link"
                className="text-success p-0 ms-2"
                disabled={isLoading || !inputValue.trim()}
              >
                <span style={{ fontSize: '20px' }}>➤</span>
              </Button>
            </Form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBox;