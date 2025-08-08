import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send, Plus, MessageSquare } from 'lucide-react';
import DOMPurify from 'dompurify';
import { NinjaLogo } from '@/components/logo';
import { ChatMessage } from '@/components/ChatMessage';

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Load messages from localStorage on initial render
  useEffect(() => {
    try {
      const storedMessages = window.localStorage.getItem('chatHistory');
      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      }
    } catch (error) {
      console.error("Failed to parse messages from localStorage", error);
    }
  }, []);

  // Save messages to localStorage
  useEffect(() => {
    if(messages.length > 0) {
      window.localStorage.setItem('chatHistory', JSON.stringify(messages));
    }
  }, [messages]);

  // Handle message sending with AI
  const sendMessage = async () => {
    if (!currentMessage.trim()) return;

    const userInput = currentMessage;
    
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: userInput,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage('');
    setIsTyping(true);

    try {
      // Call AI API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userInput }),
      });

      const data = await response.json();
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.response,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Sorry yaar, kuch technical problem ho gayi. Thoda der baad try karo!',
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };


  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#1a1a1a' }}>
      {/* Left Sidebar */}
      <div className="w-64 flex flex-col" style={{ backgroundColor: '#202123' }}>
        {/* New Chat Button */}
        <div className="p-3">
          <Button 
            onClick={() => {
              setMessages([]);
              setCurrentMessage('');
              window.localStorage.removeItem('chatHistory');
            }}
            className="w-full flex items-center justify-center space-x-2 bg-transparent border border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-gray-500 transition-colors duration-200 rounded-lg py-3"
          >
            <Plus size={16} />
            <span>New Chat</span>
          </Button>
        </div>
        
        {/* Sidebar Content */}
        <div className="flex-1 flex items-center justify-center px-3 pb-3">
          <div className="text-center text-gray-400 text-sm">
            Start a new conversation with Sudaislofar
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {messages.length === 0 ? (
          /* Beautiful Header for Empty Chat */
          <div className="flex-1 flex flex-col items-center justify-center px-6">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-6">
                <NinjaLogo />
                <h1 className="text-4xl font-bold text-white ml-4">Sudaislofar</h1>
              </div>
              <p className="text-gray-400 text-lg mb-8">
                Your intelligent Hinglish AI companion
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl">
                <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                  <h3 className="text-white font-medium mb-2">💬 Natural Conversations</h3>
                  <p className="text-gray-400 text-sm">Chat in Hindi, English, or Hinglish - I understand it all</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                  <h3 className="text-white font-medium mb-2">🎯 Smart Assistance</h3>
                  <p className="text-gray-400 text-sm">Get help with questions, creative writing, and problem-solving</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                  <h3 className="text-white font-medium mb-2">✨ Rich Responses</h3>
                  <p className="text-gray-400 text-sm">Beautifully formatted answers with headings, lists, and styling</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Messages Container */
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="max-w-4xl mx-auto px-6 py-6 space-y-6">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gray-700 border border-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <NinjaLogo size={24} className="text-blue-400" />
                  </div>
                  <div className="bg-gray-800 border border-gray-700 text-gray-300 px-6 py-4 rounded-2xl">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce-dots"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce-dots-delay-1"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce-dots-delay-2"></div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="border-t border-gray-700 bg-gray-900">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-end space-x-3">
              <div className="flex-1 relative">
                <Textarea
                  value={currentMessage}
                  onChange={(e) => setCurrentMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                  placeholder="Message Sudaislofar... (Press Enter to send, Shift+Enter for new line)"
                  className="min-h-[44px] max-h-32 resize-none bg-gray-800 border-gray-600 text-gray-100 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500 pr-12"
                  rows={1}
                />
              </div>
              <Button 
                onClick={sendMessage}
                disabled={!currentMessage.trim() || isTyping}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white p-3 rounded-lg transition-colors duration-200 glow-on-hover"
              >
                <Send size={18} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
