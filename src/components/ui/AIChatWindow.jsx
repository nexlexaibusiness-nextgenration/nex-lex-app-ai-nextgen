// src/components/AIChatWindow.jsx
import React from 'react';
import { X, Send } from 'lucide-react'; // Import icons for close and send

function AIChatWindow({ onClose }) {
  // Basic state for messages and input (we'll connect this to AI later)
  const [messages, setMessages] = React.useState([
    { id: 1, text: "Hello! How can I assist you today?", sender: "ai" }
  ]);
  const [input, setInput] = React.useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setMessages([...messages, { id: messages.length + 1, text: input, sender: "user" }]);
      setInput('');
      // In a later step, we'll send this message to our AI backend
    }
  };

  return (
    <div className="fixed bottom-24 right-6 w-80 bg-white rounded-lg shadow-xl flex flex-col overflow-hidden themed-bg-surface border border-gray-200">
      {/* Header */}
      <div className="flex items-center justify-between p-3 bg-blue-600 text-white themed-bg-primary">
        <h3 className="font-semibold">AI Assistant</h3>
        <button onClick={onClose} className="p-1 rounded-full hover:bg-blue-700 themed-text-on-primary">
          <X size={20} /> {/* Close icon */}
        </button>
      </div>

      {/* Message Display Area */}
      <div className="flex-1 p-3 overflow-y-auto space-y-2" style={{ maxHeight: 'calc(100vh - 200px)' }}> {/* Adjust max-height as needed */}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[70%] p-2 rounded-lg ${
                msg.sender === 'user'
                  ? 'bg-blue-100 themed-bg-primary themed-text-on-primary ml-auto' // User's message styling
                  : 'bg-gray-100 themed-bg-surface border themed-border themed-text-primary' // AI's message styling
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <form onSubmit={handleSendMessage} className="flex p-3 border-t border-gray-200 themed-border themed-bg-surface">
        <input
          type="text"
          className="flex-1 px-3 py-2 rounded-l-md border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 themed-bg-surface themed-text-primary"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded-r-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 themed-bg-primary"
        >
          <Send size={20} /> {/* Send icon */}
        </button>
      </form>
    </div>
  );
}

export default AIChatWindow;