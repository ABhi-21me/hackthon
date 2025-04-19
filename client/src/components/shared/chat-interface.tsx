import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useMutation, useQuery } from '@tanstack/react-query';
import { ChatMessage } from '@/lib/types';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { Send, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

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
  
  // Pull initial messages from server
  const { data: messages = [], isLoading } = useQuery<ChatMessage[]>({
    queryKey: [`/api/users/${userId}/chat`],
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      console.log("Sending message:", content);
      setIsProcessing(true);
      
      try {
        // Always use the server API for reliability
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
      } catch (error) {
        console.error('Error sending message:', error);
        throw error;
      } finally {
        setIsProcessing(false);
      }
    },
    onSuccess: (newMessages) => {
      // Just invalidate the query to refetch messages from server
      queryClient.invalidateQueries({ queryKey: [`/api/users/${userId}/chat`] });
      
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
              <motion.div 
                key={`${msg.id}-${index}`} 
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.3, 
                  delay: index * 0.1 > 0.5 ? 0.5 : index * 0.1 
                }}
              >
                {msg.sender === 'ai' && (
                  <motion.div 
                    className="h-8 w-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white text-sm mr-2"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    AI
                  </motion.div>
                )}
                
                <motion.div 
                  className={`${
                    msg.sender === 'ai'
                      ? 'bg-primary/10 text-gray-800 py-2 px-4 rounded-lg rounded-tl-none'
                      : 'bg-gray-200 text-gray-800 py-2 px-4 rounded-lg rounded-tr-none'
                  } max-w-[80%]`}
                  whileHover={{ scale: 1.01 }}
                >
                  <p className="text-sm whitespace-pre-line">{msg.content}</p>
                </motion.div>
                
                {msg.sender === 'user' && (
                  <motion.div 
                    className="h-8 w-8 rounded-full bg-gray-500 flex-shrink-0 flex items-center justify-center text-white text-sm ml-2"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    YOU
                  </motion.div>
                )}
              </motion.div>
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
        <motion.div
          className="flex-grow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          whileFocus={{ scale: 1.01 }}
        >
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={placeholder}
            className="w-full rounded-l-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            disabled={isProcessing || sendMessageMutation.isPending}
          />
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button 
            type="submit"
            className="bg-primary text-white rounded-r-lg px-4 py-2 flex items-center justify-center hover:bg-primary/90"
            disabled={isProcessing || sendMessageMutation.isPending || !message.trim()}
          >
            {isProcessing || sendMessageMutation.isPending ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <motion.div
                animate={{ 
                  y: [0, -2, 0],
                }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: "loop"
                }}
              >
                <Send className="h-4 w-4" />
              </motion.div>
            )}
          </Button>
        </motion.div>
      </form>
    </div>
  );
}