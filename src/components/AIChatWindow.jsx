import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Maximize, Minimize } from 'lucide-react';

const getAIResponse = (userMessage) => {
  if (userMessage.toLowerCase().includes('hello')) {
    return 'Hello there! How can I assist you with your business today?';
  } else if (userMessage.toLowerCase().includes('help')) {
    return 'I can help you manage your CRM, organize documents, and provide insights. What would you like to do?';
  } else {
    return "I'm sorry, I didn't understand that. Please ask me about CRM, documents, or business insights.";
  }
};

// We will now accept two props from the parent Dashboard component
const AIChatWindow = ({ isChatExpanded, onToggleExpand }) => {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hello! I'm your personal AI business assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;
    const newUserMessage = { sender: 'user', text: input.trim() };
    setMessages((prevMessages) => [...prevMessages, newUserMessage]);
    
    setTimeout(() => {
      const aiResponse = getAIResponse(input);
      const newAIResponse = { sender: 'bot', text: aiResponse };
      setMessages((prevMessages) => [...prevMessages, newAIResponse]);
    }, 500);

    setInput('');
  };

  return (
    <div className="flex flex-col h-full bg-slate-800 rounded-lg shadow-xl themed-border border border-gray-700">
      {/* Chat Header with the Expand/Minimize Button */}
      <div className="p-4 border-b border-gray-700 flex items-center justify-between bg-slate-900 rounded-t-lg">
        <div className="flex items-center">
          <Bot size={24} className="text-cyan-400 mr-2" />
          <h2 className="text-xl font-bold font-display text-white">AI Assistant</h2>
        </div>
        <button
          onClick={onToggleExpand}
          className="text-gray-400 hover:text-white transition-colors duration-200"
          title={isChatExpanded ? 'Minimize Chat' : 'Expand Chat'}
        >
          {isChatExpanded ? <Minimize size={20} /> : <Maximize size={20} />}
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((message, index) => (
          <div key={index} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`p-3 rounded-xl max-w-sm ${message.sender === 'user' ? 'bg-cyan-600 text-white rounded-br-none' : 'bg-gray-700 text-gray-100 rounded-bl-none'}`}>
              {message.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-700 flex items-center bg-slate-900 rounded-b-lg">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask your AI assistant..."
          className="flex-1 p-3 rounded-l-lg bg-gray-700 text-gray-100 placeholder-gray-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="bg-cyan-600 text-white p-3 rounded-r-lg hover:bg-cyan-500 disabled:bg-gray-600 transition-colors duration-200"
        >
          <Send size={24} />
        </button>
      </form>
    </div>
  );
};

export default AIChatWindow;