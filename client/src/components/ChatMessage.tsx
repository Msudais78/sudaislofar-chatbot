import { NinjaLogo } from '@/components/logo';
import DOMPurify from 'dompurify';

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage = ({ message }: ChatMessageProps) => {
  return (
    <div
      key={message.id}
      className={`flex items-start space-x-4 animate-fade-in ${
        message.isUser ? 'flex-row-reverse space-x-reverse' : ''
      }`}
    >
      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
        message.isUser
          ? 'bg-blue-600'
          : 'bg-gray-700 border border-gray-600'
      }`}>
        {message.isUser ? (
          <span className="text-white text-sm font-medium">You</span>
        ) : (
          <NinjaLogo size={24} className="text-blue-400" />
        )}
      </div>
      <div className={`max-w-3xl ${
        message.isUser ? 'text-right' : ''
      }`}>
        <div className={`inline-block px-6 py-4 rounded-2xl ${
          message.isUser
            ? 'bg-blue-600 text-white'
            : 'bg-gray-800 text-gray-100 border border-gray-700'
        }`}>
          <div
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(message.content) }}
            className="chat-content"
          />
        </div>
      </div>
    </div>
  );
};
