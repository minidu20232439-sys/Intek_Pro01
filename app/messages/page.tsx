'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Send, Paperclip, Smile } from 'lucide-react';
import { useFirebase } from '@/lib/firebase/FirebaseProvider';

interface Message {
  id: string;
  sender: 'customer' | 'admin';
  text: string;
  timestamp: Date;
  senderName: string;
}

export default function MessagesPage() {
  const router = useRouter();
  const { user, loading } = useFirebase();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'admin',
      text: 'Hello! Welcome to Intek Solution support. How can we help you today?',
      timestamp: new Date(Date.now() - 3600000),
      senderName: 'Support Team',
    },
    {
      id: '2',
      sender: 'customer',
      text: 'Hi! I have a question about my order.',
      timestamp: new Date(Date.now() - 3000000),
      senderName: 'You',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
      return;
    }
  }, [user, loading, router]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputText.trim()) return;

    setSending(true);

    // Add message to list
    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'customer',
      text: inputText,
      timestamp: new Date(),
      senderName: 'You',
    };

    setMessages([...messages, newMessage]);
    setInputText('');

    // Simulate admin response
    setTimeout(() => {
      const adminResponse: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'admin',
        text: "Thanks for your message! We've received your inquiry and will respond shortly.",
        timestamp: new Date(),
        senderName: 'Support Team',
      };
      setMessages((prev) => [...prev, adminResponse]);
      setSending(false);
    }, 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-cyan-primary text-2xl font-orbitron">
          Loading...
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 h-screen flex flex-col">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card-glow p-6 mb-6"
        >
          <h1 className="heading-futuristic text-2xl md:text-3xl">
            Chat with <span className="text-gradient">Support Team</span>
          </h1>
          <p className="text-white-soft/70 text-sm mt-1">
            We typically respond within 1-2 hours during business hours
          </p>
        </motion.div>

        {/* Messages Container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex-1 card-glow p-6 overflow-y-auto space-y-4 mb-6"
        >
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.sender === 'admin' ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  message.sender === 'admin'
                    ? 'bg-gray-dark/60 border border-cyan-primary/20'
                    : 'bg-cyan-primary/20 border border-cyan-primary/50'
                }`}
              >
                <p className="text-xs font-rajdhani mb-1 opacity-70">
                  {message.senderName}
                </p>
                <p className="text-white-soft text-sm break-words">
                  {message.text}
                </p>
                <p className="text-xs opacity-50 mt-1">
                  {message.timestamp.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </motion.div>

        {/* Input Area */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSendMessage}
          className="card-glow p-6"
        >
          <div className="flex gap-3 mb-3">
            <button
              type="button"
              className="text-cyan-primary hover:text-blue-neon transition-colors p-2 rounded-lg hover:bg-cyan-primary/10"
            >
              <Paperclip size={20} />
            </button>
            <button
              type="button"
              className="text-cyan-primary hover:text-blue-neon transition-colors p-2 rounded-lg hover:bg-cyan-primary/10"
            >
              <Smile size={20} />
            </button>
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors placeholder-white-soft/40"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || sending}
              className="btn-primary inline-flex items-center gap-2 px-6 disabled:opacity-50"
            >
              <Send size={20} />
            </button>
          </div>

          <p className="text-xs text-white-soft/50 mt-3 text-center">
            Messages are encrypted and stored securely
          </p>
        </motion.form>
      </div>
    </div>
  );
}
