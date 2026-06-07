'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would send the email or save to Firestore
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="heading-futuristic text-5xl md:text-6xl mb-4">
            Get in <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-white-soft/70 text-lg">
            We'd love to hear from you. Send us a message!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Info */}
          {[
            { icon: Mail, label: 'Email', value: 'contact@intek.lk', link: 'mailto:contact@intek.lk' },
            { icon: Phone, label: 'Phone', value: '+94 70 123 4567', link: 'tel:+94701234567' },
            { icon: MapPin, label: 'Location', value: 'Colombo, Sri Lanka', link: '#' },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={idx}
                href={item.link}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="card-glow p-6 text-center hover:border-cyan-primary/50 transition-all"
              >
                <Icon className="text-cyan-primary mx-auto mb-4" size={32} />
                <p className="text-white-soft/70 text-sm mb-2">{item.label}</p>
                <p className="heading-futuristic text-lg">{item.value}</p>
              </motion.a>
            );
          })}
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-2xl mx-auto card-glow p-8"
        >
          <h2 className="heading-futuristic text-2xl mb-8">Send us a Message</h2>

          {submitted ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">✓</div>
              <p className="heading-futuristic text-2xl text-green-400 mb-2">
                Message Sent!
              </p>
              <p className="text-white-soft/70">
                We'll get back to you as soon as possible.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white-soft/80 font-rajdhani mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white-soft/80 font-rajdhani mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-white-soft/80 font-rajdhani mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-white-soft/80 font-rajdhani mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors h-32 resize-none"
                  required
                />
              </div>

              <button type="submit" className="w-full btn-primary inline-flex items-center justify-center gap-2">
                <Send size={20} />
                Send Message
              </button>
            </form>
          )}
        </motion.div>

        {/* Map Section (Placeholder) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 card-glow p-8 h-96 flex items-center justify-center"
        >
          <p className="text-white-soft/70">
            Map integration coming soon
          </p>
        </motion.div>
      </div>
    </div>
  );
}
