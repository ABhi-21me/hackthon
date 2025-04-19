import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { ChatMessage } from '@/lib/types';
import { chatMessages as mockChatMessages } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

export default function AiAssistantSection() {
  const [message, setMessage] = useState('');
  const { toast } = useToast();
  
  const { data: messages, isLoading } = useQuery<ChatMessage[]>({
    queryKey: ['/api/users/1/chat'],
    initialData: mockChatMessages,
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      const response = await apiRequest('POST', '/api/chat', {
        userId: 1,
        sender: 'user',
        content
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/users/1/chat'] });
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

  const quickActions = [
    { icon: 'ri-file-list-line', text: 'Create learning plan' },
    { icon: 'ri-calendar-check-line', text: 'Schedule skills assessment' },
    { icon: 'ri-pie-chart-line', text: 'Analyze industry trends' },
    { icon: 'ri-medal-line', text: 'Find certification paths' },
    { icon: 'ri-question-line', text: 'Interview preparation' }
  ];

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold font-poppins">Your AI Career Assistant</h2>
      </div>
      
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          {/* Chat Area */}
          <div className="p-6 lg:w-3/4 border-b lg:border-b-0 lg:border-r border-gray-200">
            <div className="mb-4 flex items-center">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white">
                  <i className="ri-robot-line"></i>
                </div>
                <div className="ml-3">
                  <h3 className="font-poppins font-medium">Career Guide AI</h3>
                  <p className="text-xs text-gray-500">Your personal career advisor</p>
                </div>
              </div>
              <div className="ml-auto">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-gray-400 hover:text-gray-600"
                  onClick={() => queryClient.invalidateQueries({ queryKey: ['/api/users/1/chat'] })}
                >
                  <i className="ri-restart-line"></i>
                </Button>
              </div>
            </div>
            
            <div className="h-64 mb-4 overflow-y-auto border border-gray-100 rounded-lg p-4 bg-gray-50">
              {isLoading ? (
                <p className="text-center text-gray-500">Loading messages...</p>
              ) : (
                messages?.map((message) => (
                  <div 
                    key={message.id} 
                    className={`mb-4 flex ${message.sender === 'user' ? 'justify-end' : ''}`}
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
                        <span>JD</span>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
            
            <form className="flex" onSubmit={handleSendMessage}>
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask about your career path..."
                className="flex-grow rounded-l-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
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
          
          {/* Quick Actions */}
          <div className="p-6 lg:w-1/4">
            <h3 className="font-poppins font-medium mb-4">Quick Actions</h3>
            <div className="space-y-3">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="w-full text-left p-3 rounded-lg text-sm hover:bg-gray-100 flex items-center justify-start"
                  onClick={() => setMessage(action.text)}
                >
                  <i className={`${action.icon} text-primary mr-2`}></i>
                  {action.text}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
