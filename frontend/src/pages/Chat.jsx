import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { api } from '../services/api';

const Chat = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I'm your AI Farm Assistant. Ask me anything about your crops or livestock.", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const response = await api.chat(userMessage.text);
            const botMessage = { id: Date.now() + 1, text: response.response, sender: 'bot' };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error("Chat error:", error);
            const errorMessage = { id: Date.now() + 1, text: "Sorry, I'm having trouble connecting right now.", sender: 'bot' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column' }}>
            <header style={{ marginBottom: '20px', textAlign: 'center' }}>
                <h1>Farm Assistant</h1>
                <p>Powered by Mojave AI</p>
            </header>

            <div className="card" style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                padding: '0',
                overflow: 'hidden',
                background: 'var(--bg-main)',
                border: '1px solid #e2e8f0'
            }}>
                <div style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px'
                }}>
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            style={{
                                display: 'flex',
                                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                alignItems: 'flex-end',
                                gap: '8px'
                            }}
                        >
                            {msg.sender === 'bot' && (
                                <div style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    background: 'var(--primary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white'
                                }}>
                                    <Bot size={18} />
                                </div>
                            )}

                            <div style={{
                                maxWidth: '75%',
                                padding: '12px 16px',
                                borderRadius: '16px',
                                borderBottomLeftRadius: msg.sender === 'bot' ? '4px' : '16px',
                                borderBottomRightRadius: msg.sender === 'user' ? '4px' : '16px',
                                background: msg.sender === 'user' ? 'var(--primary)' : 'white',
                                color: msg.sender === 'user' ? 'white' : 'var(--text-main)',
                                boxShadow: 'var(--shadow-sm)'
                            }}>
                                {msg.text}
                            </div>

                            {msg.sender === 'user' && (
                                <div style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    background: 'var(--accent)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white'
                                }}>
                                    <User size={18} />
                                </div>
                            )}
                        </div>
                    ))}
                    {loading && (
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            <div style={{ width: '32px' }} />
                            <span>Thinking...</span>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <form onSubmit={handleSend} style={{
                    padding: '16px',
                    background: 'white',
                    borderTop: '1px solid #e2e8f0',
                    display: 'flex',
                    gap: '10px'
                }}>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask about your farm..."
                        style={{
                            flex: 1,
                            padding: '12px 16px',
                            borderRadius: '24px',
                            border: '1px solid #e2e8f0',
                            outline: 'none',
                            fontSize: '1rem'
                        }}
                    />
                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ borderRadius: '50%', width: '48px', height: '48px', padding: 0 }}
                        disabled={!input.trim() || loading}
                    >
                        <Send size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Chat;
