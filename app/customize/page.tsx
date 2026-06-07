'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Eye, X, Send } from 'lucide-react';
import { useFirebase } from '@/lib/firebase/FirebaseProvider';

const mockTemplates = [
  {
    id: 1,
    name: 'Baby Birthday Design-1',
    image: 'https://images.unsplash.com/photo-1609291203735-75e5c4e97b77?w=300&h=300&fit=crop',
    category: 'Birthday',
    price: 2500,
  },
  {
    id: 2,
    name: 'Wedding Invitation',
    image: 'https://images.unsplash.com/photo-1517048679383-033189eb973b?w=300&h=300&fit=crop',
    category: 'Wedding',
    price: 5000,
  },
  {
    id: 3,
    name: 'Farewell Design',
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=300&h=300&fit=crop',
    category: 'Events',
    price: 2200,
  },
  {
    id: 4,
    name: 'Business Card',
    image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=300&h=300&fit=crop',
    category: 'Business',
    price: 2000,
  },
  {
    id: 5,
    name: 'Event Ticket',
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300&h=300&fit=crop',
    category: 'Events',
    price: 2200,
  },
  {
    id: 6,
    name: 'Certificate',
    image: 'https://images.unsplash.com/photo-1614008375890-cb53b6c5f8d5?w=300&h=300&fit=crop',
    category: 'Certificates',
    price: 1800,
  },
  {
    id: 7,
    name: 'Menu Card',
    image: 'https://images.unsplash.com/photo-1585521922965-93bdf5f72f2e?w=300&h=300&fit=crop',
    category: 'Restaurant',
    price: 2500,
  },
  {
    id: 8,
    name: 'Banner Design',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=300&fit=crop',
    category: 'Marketing',
    price: 3500,
  },
];

export default function CustomizePage() {
  const router = useRouter();
  const { user, loading } = useFirebase();
  const [selectedTemplate, setSelectedTemplate] = useState<(typeof mockTemplates)[0] | null>(null);
  const [preview, setPreview] = useState(false);
  const [customization, setCustomization] = useState({
    name: '',
    colors: '#00F5FF',
    additionalText: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSelectTemplate = (template: typeof mockTemplates[0]) => {
    setSelectedTemplate(template);
    setSubmitted(false);
  };

  const handleSubmitCustomization = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      router.push('/login');
      return;
    }

    // Here you would save to Firestore
    setSubmitted(true);
    setTimeout(() => {
      setSelectedTemplate(null);
      router.push('/dashboard');
    }, 2000);
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="heading-futuristic text-5xl md:text-6xl mb-4">
            <span className="text-gradient">CUSTOMIZE</span>
          </h1>
          <p className="text-white-soft/70 text-lg">
            Browse our templates and request your custom design
          </p>
        </motion.div>

        {/* Templates Grid */}
        {!selectedTemplate ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {mockTemplates.map((template, idx) => (
              <motion.div
                key={template.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="card-glow overflow-hidden group cursor-pointer"
                onClick={() => handleSelectTemplate(template)}
              >
                <div className="relative h-48 overflow-hidden bg-dark-navy/50">
                  <img
                    src={template.image}
                    alt={template.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreview(true);
                      setSelectedTemplate(template);
                    }}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <div className="bg-cyan-primary text-dark-bg p-3 rounded-full">
                      <Eye size={24} />
                    </div>
                  </button>
                </div>

                <div className="p-4">
                  <span className="text-cyan-primary text-xs font-rajdhani">
                    {template.category}
                  </span>
                  <h3 className="heading-futuristic text-lg mt-2 mb-2">
                    {template.name}
                  </h3>
                  <p className="text-cyan-primary font-rajdhani font-bold">
                    Rs. {template.price.toLocaleString()}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* Customization Form */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl mx-auto"
          >
            <button
              onClick={() => setSelectedTemplate(null)}
              className="mb-6 inline-flex items-center gap-2 text-cyan-primary hover:text-blue-neon transition-colors"
            >
              <X size={20} /> Back to Templates
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Preview */}
              <div className="card-glow p-6 h-fit">
                <h3 className="heading-futuristic mb-4">Preview</h3>
                <img
                  src={selectedTemplate.image}
                  alt={selectedTemplate.name}
                  className="w-full rounded-lg mb-4"
                />
                <div className="space-y-2">
                  <p className="text-white-soft/70">
                    <span className="text-cyan-primary">Template:</span> {selectedTemplate.name}
                  </p>
                  <p className="text-white-soft/70">
                    <span className="text-cyan-primary">Category:</span> {selectedTemplate.category}
                  </p>
                  <p className="text-2xl font-bold text-cyan-primary">
                    Rs. {selectedTemplate.price.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Customization Form */}
              <div className="card-glow p-6">
                <h3 className="heading-futuristic mb-6">Customize Design</h3>

                <form onSubmit={handleSubmitCustomization} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-white-soft/80 font-rajdhani mb-2">
                      Your Name / Business Name
                    </label>
                    <input
                      type="text"
                      value={customization.name}
                      onChange={(e) =>
                        setCustomization({ ...customization, name: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  {/* Color Selection */}
                  <div>
                    <label className="block text-white-soft/80 font-rajdhani mb-2">
                      Primary Color
                    </label>
                    <input
                      type="color"
                      value={customization.colors}
                      onChange={(e) =>
                        setCustomization({ ...customization, colors: e.target.value })
                      }
                      className="w-full h-12 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Additional Text */}
                  <div>
                    <label className="block text-white-soft/80 font-rajdhani mb-2">
                      Additional Text
                    </label>
                    <input
                      type="text"
                      value={customization.additionalText}
                      onChange={(e) =>
                        setCustomization({ ...customization, additionalText: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors"
                      placeholder="e.g., tagline, date, etc."
                    />
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-white-soft/80 font-rajdhani mb-2">
                      Custom Requirements / Notes
                    </label>
                    <textarea
                      value={customization.notes}
                      onChange={(e) =>
                        setCustomization({ ...customization, notes: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors h-24 resize-none"
                      placeholder="Describe any special requirements..."
                    />
                  </div>

                  {submitted ? (
                    <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
                      <p className="text-green-200">✓ Customization request submitted!</p>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading || !user}
                      className="w-full btn-primary inline-flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <Send size={20} />
                      Request This Design
                    </button>
                  )}

                  {!loading && !user && (
                    <div className="p-4 bg-blue-neon/10 border border-blue-neon/30 rounded-lg">
                      <p className="text-white-soft/80 text-sm">
                        <Link href="/login" className="text-cyan-primary hover:text-blue-neon">
                          Sign in
                        </Link>
                        {' '}to submit a customization request
                      </p>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
