import { motion } from 'framer-motion';
import { ChatMessage } from '@/lib/types';

interface AnimatedChatMessageProps {
  message: ChatMessage;
  index: number;
  isLatest: boolean;
}

export default function AnimatedChatMessage({ 
  message, 
  index, 
  isLatest 
}: AnimatedChatMessageProps) {
  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    visible: (i: number) => ({
      opacity: 1,
      transition: {
        delay: i * 0.1,
        staggerChildren: 0.05
      }
    })
  };

  const item = {
    hidden: { 
      y: 20, 
      opacity: 0 
    },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 24
      }
    }
  };

  const typingAnimation = {
    visible: {
      transition: {
        staggerChildren: 0.1,
        repeat: Infinity,
        repeatType: "reverse" as const
      }
    }
  };

  const dot = {
    hidden: { y: 0 },
    visible: { y: -5 }
  };

  return (
    <motion.div
      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
      initial="hidden"
      animate="visible"
      variants={container}
      custom={index}
    >
      {message.sender === 'ai' && (
        <motion.div
          variants={item}
          className="h-8 w-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white text-sm mr-2"
        >
          AI
        </motion.div>
      )}
      
      <motion.div
        variants={item}
        className={`${
          message.sender === 'ai'
            ? 'bg-primary/10 text-gray-800 py-2 px-4 rounded-lg rounded-tl-none'
            : 'bg-gray-200 text-gray-800 py-2 px-4 rounded-lg rounded-tr-none'
        } max-w-[80%]`}
        whileHover={{ scale: 1.01 }}
      >
        <p className="text-sm whitespace-pre-line">{message.content}</p>
      </motion.div>
      
      {message.sender === 'user' && (
        <motion.div
          variants={item}
          className="h-8 w-8 rounded-full bg-gray-500 flex-shrink-0 flex items-center justify-center text-white text-sm ml-2"
        >
          YOU
        </motion.div>
      )}
    </motion.div>
  );
}