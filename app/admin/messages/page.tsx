'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { MessageSquare, Send } from 'lucide-react';
import { useFirebase } from '@/lib/firebase/FirebaseProvider';

export default function AdminMessagesPage() {
  const router = useRouter();
  const { user, loading, isAdmin } = useFirebase();
  const [selectedConversation, setSelectedConversation] = useState(0);
  const [messages, setMessages] = useState<any[]>([
    { id: '1', sender: 'customer', text: 'Hi, I have a question about my order', name: 'John Doe', time: '2 hours ago' },
    { id: '2', sender: 'admin', text: 'Hello! How can we help?', name: 'Support', time: '1 hour ago' },
    { id: '3', sender: 'customer', text: 'When will my order be ready?', name: 'John Doe', time: '45 minutes ago' },
  ]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      router.push('/admin');
    }
  }, [user, loading, isAdmin, router]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (loading || !isAdmin) {
    return null;
  }

  const conversations = [
    { id: 1, name: 'John Doe', lastMessage: 'When will my order be ready?', unread: 1, avatar: '👤' },
    { id: 2, name: 'Jane Smith', lastMessage: 'Thank you for the quick response!', unread: 0, avatar: '👤' },
    { id: 3, name: 'Bob Wilson', lastMessage: 'Can I customize the design?', unread: 2, avatar: '👤' },
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      sender: 'admin',
      text: inputText,
      name: 'Support',
      time: 'now',
    };

    setMessages([...messages, newMessage]);
    setInputText('');
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="heading-futuristic text-4xl mb-8">
            <MessageSquare className="inline mr-3" size={32} />
            Customer Messages
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
            {/* Conversation List */}
            <div className="card-glow p-6 overflow-y-auto">
              <h2 className="heading-futuristic text-lg mb-4">Conversations</h2>
              <div className="space-y-3">
                {conversations.map((conv, idx) => (
                  <button
                    key={conv.id}
                    onClick={() => setSelectedConversation(idx)}
                    className={`w-full text-left p-4 rounded-lg transition-all ${
                      selectedConversation === idx
                        ? 'bg-cyan-primary/20 border-2 border-cyan-primary'
                        : 'bg-dark-navy/50 border border-cyan-primary/10 hover:border-cyan-primary/30'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="heading-futuristic">{conv.avatar} {conv.name}</span>
                      {conv.unread > 0 && (
                        <span className="bg-cyan-primary text-dark-bg text-xs px-2 py-1 rounded-full font-bold">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                    <p className="text-white-soft/70 text-sm line-clamp-1">{conv.lastMessage}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="lg:col-span-2 card-glow p-6 flex flex-col">
              <h2 className="heading-futuristic text-lg mb-4 pb-4 border-b border-cyan-primary/20">
                {conversations[selectedConversation]?.name}
              </h2>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-6">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-2 ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-3 rounded-lg ${
                        msg.sender === 'admin'
                          ? 'bg-cyan-primary/20 border border-cyan-primary/50'
                          : 'bg-dark-navy/60 border border-cyan-primary/20'
                      }`}
                    >
                      <p className="text-xs font-rajdhani opacity-70 mb-1">{msg.name}</p>
                      <p className="text-white-soft">{msg.text}</p>
                      <p className="text-xs opacity-50 mt-1">{msg.time}</p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <form onSubmit={handleSendMessage} className="flex gap-3">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type a response..."
                  className="flex-1 px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft"
                />
                <button
                  type="submit"
                  className="btn-primary inline-flex items-center gap-2 px-6"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
