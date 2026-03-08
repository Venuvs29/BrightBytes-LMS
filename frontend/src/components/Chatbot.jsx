import React, { useState, useRef, useEffect } from 'react';
import api from '../api/axios';
import './Chatbot.css';

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hi! I\'m your BrightBytes AI assistant. How can I help you today?' }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const { data } = await api.post('/chat', {
                messages: [...messages, userMessage]
            });
            setMessages(prev => [...prev, data.message]);
        } catch (error) {
            console.error('Chat error:', error);
            const errorMessage = error.response?.data?.message || 'I\'m sorry, I\'m having trouble connecting to the AI service. Please try again in 1 minute.';
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: errorMessage
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="chatbot-wrapper">
            <button
                className="chatbot-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Chatbot"
            >
                {isOpen ? '✕' : <img src="/chatbot-logo.png" alt="AI" className="chatbot-logo-toggle" />}
            </button>

            {isOpen && (
                <div className="chatbot-container">
                    <div className="chatbot-header">
                        <div className="chatbot-header-info">
                            <img src="/chatbot-logo.png" alt="Bot" className="chatbot-header-logo" />
                            <div className="chatbot-status"></div>
                            <h3>BrightBytes AI</h3>
                        </div>
                        <button className="chatbot-close" onClick={() => setIsOpen(false)}>×</button>
                    </div>

                    <div className="chatbot-messages">
                        {messages.map((msg, i) => (
                            <div key={i} className={`message ${msg.role === 'user' ? 'user' : 'bot'}`}>
                                {msg.content}
                            </div>
                        ))}
                        {isLoading && (
                            <div className="message bot typing-indicator">
                                <span></span><span></span><span></span>
                                <span style={{ marginLeft: 8 }}>AI is thinking...</span>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <form className="chatbot-input-area" onSubmit={handleSend}>
                        <input
                            type="text"
                            className="chatbot-input"
                            placeholder="Ask me anything..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            className="chatbot-send"
                            disabled={isLoading || !input.trim()}
                        >
                            <span style={{ fontSize: 18 }}>➤</span>
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}
