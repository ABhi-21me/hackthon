import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useMutation, useQuery } from '@tanstack/react-query';
import { ChatMessage } from '@/lib/types';
import { chatMessages as mockChatMessages } from '@/lib/mock-data';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { generateCareerAdvice } from '@/lib/openai';

interface ChatInterfaceProps {
  userId?: number;
  placeholder?: string;
  presetMessages?: string[];
  simplified?: boolean;
  className?: string;
}

export default function ChatInterface({ 
  userId = 1, 
  placeholder = 'Ask about your career path...', 
  presetMessages = [],
  simplified = false,
  className = ''
}: ChatInterfaceProps) {
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  const { data: messages, isLoading } = useQuery<ChatMessage[]>({
    queryKey: [`/api/users/${userId}/chat`],
    initialData: mockChatMessages,
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      try {
        // For simplified mode, we'll use local OpenAI API directly
        if (simplified) {
          const aiResponse = await generateCareerAdvice(content);
          // Return mock messages that will be used in the UI
          return [
            { id: Date.now(), userId, sender: 'user', content, timestamp: new Date().toISOString() },
            { id: Date.now() + 1, userId, sender: 'ai', content: aiResponse, timestamp: new Date().toISOString() }
          ] as ChatMessage[];
        } else {
          // Use the server API for regular mode
          const response = await apiRequest('POST', '/api/chat', {
            userId,
            sender: 'user',
            content
          });
          return await response.json();
        }
      } catch (error) {
        console.error('Error sending message:', error);
        throw error;
      }
    },
    onSuccess: (newMessages) => {
      if (simplified) {
        // In simplified mode, we update the local state with the new messages
        queryClient.setQueryData([`/api/users/${userId}/chat`], (old: ChatMessage[] = []) => {
          return [...old, ...newMessages];
        });
      } else {
        // In regular mode, we invalidate the query to fetch fresh data
        queryClient.invalidateQueries({ queryKey: [`/api/users/${userId}/chat`] });
      }
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: 'Failed to send message. Please try again.',
        variant: 'destructive'
      });
    }
  });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      sendMessageMutation.mutate(message);
      setMessage('');
    }
  };

  const handlePresetMessage = (presetMessage: string) => {
    sendMessageMutation.mutate(presetMessage);
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className={`flex flex-col ${className}`}>
      {/* Chat Messages */}
      <div className={`${simplified ? 'h-48' : 'h-64'} mb-4 overflow-y-auto border border-gray-100 rounded-lg p-4 bg-gray-50`}>
        {isLoading ? (
          <p className="text-center text-gray-500">Loading messages...</p>
        ) : messages?.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500 text-center">
              No messages yet. Start a conversation by typing below or selecting a preset question.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages?.map((message) => (
              <div 
                key={message.id} 
                className={`flex ${message.sender === 'user' ? 'justify-end' : ''}`}
              >
                {message.sender === 'ai' && (
                  <div className="h-8 w-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white text-sm">
                    <i className="ri-robot-line"></i>
                  </div>
                )}
                
                <div 
                  className={`${
                    message.sender === 'ai'
                      ? 'ml-3 bg-primary/10 py-2 px-4 rounded-lg rounded-tl-none'
                      : 'mr-3 bg-gray-100 py-2 px-4 rounded-lg rounded-tr-none'
                  } max-w-[80%]`}
                >
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                </div>
                
                {message.sender === 'user' && (
                  <div className="h-8 w-8 rounded-full bg-gray-300 flex-shrink-0 flex items-center justify-center text-white text-sm">
                    <span>U</span>
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>
      
      {/* Preset Messages */}
      {presetMessages.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {presetMessages.map((presetMessage, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => handlePresetMessage(presetMessage)}
              disabled={sendMessageMutation.isPending}
            >
              {presetMessage}
            </Button>
          ))}
        </div>
      )}
      
      {/* Message Input */}
      <form className="flex" onSubmit={handleSendMessage}>
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={placeholder}
          className="flex-grow rounded-l-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
          disabled={sendMessageMutation.isPending}
        />
        <Button 
          type="submit"
          className="bg-primary text-white rounded-r-lg px-4 py-2 flex items-center justify-center hover:bg-primary/90"
          disabled={sendMessageMutation.isPending}
        >
          {sendMessageMutation.isPending ? (
            <span className="animate-spin">↻</span>
          ) : (
            <i className="ri-send-plane-fill"></i>
          )}
        </Button>
      </form>
    </div>
  );
}
