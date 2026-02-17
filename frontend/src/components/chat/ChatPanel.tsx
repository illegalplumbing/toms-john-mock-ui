import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import { chatMessagesByTier, cannedResponses } from '../../data/mockData';
import type { ChatMessage as ChatMessageType, TierRoute } from '../../types';

export default function ChatPanel() {
  const location = useLocation();
  const tierPath = location.pathname as TierRoute;
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const responseIndexRef = useRef(0);

  useEffect(() => {
    const tierMessages = chatMessagesByTier[tierPath] ?? chatMessagesByTier['/'] ?? [];
    setMessages(tierMessages);
    responseIndexRef.current = 0;
  }, [tierPath]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (content: string) => {
    const userMsg: ChatMessageType = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const response = cannedResponses[responseIndexRef.current % cannedResponses.length];
      responseIndexRef.current++;
      const aiMsg: ChatMessageType = {
        id: `ai-${Date.now()}`,
        role: 'ai',
        content: response,
        timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  const tierLabel =
    tierPath === '/inventory' ? 'Inventory Health'
    : tierPath === '/buying' ? 'Buying Intelligence'
    : 'Daily Pulse';

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <span className="chat-header-dot" />
        <span className="chat-header-title">TOMS AI</span>
        <span className="chat-header-subtitle">{tierLabel}</span>
      </div>
      <div className="chat-messages">
        {messages.map(msg => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isTyping && (
          <div className="chat-message ai">
            <div className="typing-indicator">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <ChatInput onSend={handleSend} />
    </div>
  );
}
