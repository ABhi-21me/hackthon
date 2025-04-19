import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useMutation, useQuery } from '@tanstack/react-query';
import { ChatMessage } from '@/lib/types';
import { chatMessages as mockChatMessages } from '@/lib/mock-data';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { generateCareerAdvice } from '@/lib/gemini';
import { Send, RefreshCw } from 'lucide-react';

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
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  // Pull initial messages from mock data or server
  const { data: messages = mockChatMessages, isLoading } = useQuery<ChatMessage[]>({
    queryKey: [`/api/users/${userId}/chat`],
    initialData: mockChatMessages,
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      console.log("Sending message:", content);
      setIsProcessing(true);
      
      try {
        // For simplified mode, use the Gemini API directly
        if (simplified) {
          console.log("Using simplified mode with Gemini");
          const userMessage = { 
            id: Date.now(), 
            userId, 
            sender: 'user', 
            content, 
            timestamp: new Date().toISOString() 
          } as ChatMessage;
          
          // Add user message first
          queryClient.setQueryData([`/api/users/${userId}/chat`], (old: ChatMessage[] = []) => {
            return [...old, userMessage];
          });
          
          // Get AI response
          const aiResponse = await generateCareerAdvice(content);
          console.log("Received AI response:", aiResponse.substring(0, 50) + "...");
          
          // Create AI message
          const aiMessage = { 
            id: Date.now() + 1, 
            userId, 
            sender: 'ai', 
            content: aiResponse, 
            timestamp: new Date().toISOString() 
          } as ChatMessage;
          
          return [userMessage, aiMessage];
        } else {
          // Use the server API for regular mode
          console.log("Using server API mode");
          const response = await apiRequest('POST', '/api/chat', {
            userId,
            sender: 'user',
            content
          });
          
          if (!response.ok) {
            throw new Error(`Server returned ${response.status}: ${response.statusText}`);
          }
          
          const responseData = await response.json();
          console.log("Server response:", responseData);
          return responseData;
        }
      } catch (error) {
        console.error('Error sending message:', error);
        throw error;
      } finally {
        setIsProcessing(false);
      }
    },
    onSuccess: (newMessages) => {
      if (simplified) {
        // In simplified mode, we update the local state with just the AI message
        // (user message was already added)
        if (newMessages.length > 1) {
          queryClient.setQueryData([`/api/users/${userId}/chat`], (old: ChatMessage[] = []) => {
            // Find if we already have the user message to avoid duplicates
            const userMessageExists = old.some(m => 
              m.sender === 'user' && m.content === newMessages[0].content && 
              Date.now() - new Date(m.timestamp).getTime() < 10000
            );
            
            // If user message exists, just add the AI response
            if (userMessageExists) {
              return [...old, newMessages[1]];
            }
            
            // Otherwise add both messages
            return [...old, newMessages[1]];
          });
        }
      } else {
        // In regular mode, we invalidate the query to fetch fresh data
        queryClient.invalidateQueries({ queryKey: [`/api/users/${userId}/chat`] });
      }
      
      // Scroll to the bottom after new messages are added
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    },
    onError: (error) => {
      console.error("Message error:", error);
      toast({
        title: 'Error',
        description: 'Failed to send message. Please try again.',
        variant: 'destructive'
      });
    }
  });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isProcessing && !sendMessageMutation.isPending) {
      const currentMessage = message;
      setMessage('');
      sendMessageMutation.mutate(currentMessage);
    }
  };

  const handlePresetMessage = (presetMessage: string) => {
    if (!isProcessing && !sendMessageMutation.isPending) {
      sendMessageMutation.mutate(presetMessage);
    }
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className={`flex flex-col ${className}`}>
      {/* Chat Messages */}
      <div className={`${simplified ? 'h-64' : 'h-80'} mb-4 overflow-y-auto border border-gray-200 rounded-lg p-4 bg-gray-50 shadow-sm`}>
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-center text-gray-500 flex items-center">
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
              Loading messages...
            </p>
          </div>
        ) : messages?.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500 text-center">
              No messages yet. Start a conversation by typing below or selecting a preset question.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages?.map((msg, index) => (
              <div 
                key={`${msg.id}-${index}`} 
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="h-8 w-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white text-sm mr-2">
                    AI
                  </div>
                )}
                
                <div 
                  className={`${
                    msg.sender === 'ai'
                      ? 'bg-primary/10 text-gray-800 py-2 px-4 rounded-lg rounded-tl-none'
                      : 'bg-gray-200 text-gray-800 py-2 px-4 rounded-lg rounded-tr-none'
                  } max-w-[80%]`}
                >
                  <p className="text-sm whitespace-pre-line">{msg.content}</p>
                </div>
                
                {msg.sender === 'user' && (
                  <div className="h-8 w-8 rounded-full bg-gray-500 flex-shrink-0 flex items-center justify-center text-white text-sm ml-2">
                    YOU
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
          {presetMessages.map((presetMsg, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => handlePresetMessage(presetMsg)}
              disabled={isProcessing || sendMessageMutation.isPending}
            >
              {presetMsg}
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
          disabled={isProcessing || sendMessageMutation.isPending}
        />
        <Button 
          type="submit"
          className="bg-primary text-white rounded-r-lg px-4 py-2 flex items-center justify-center hover:bg-primary/90"
          disabled={isProcessing || sendMessageMutation.isPending || !message.trim()}
        >
          {isProcessing || sendMessageMutation.isPending ? (
            <RefreshCw className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </Button>
      </form>
    </div>
  );
}
