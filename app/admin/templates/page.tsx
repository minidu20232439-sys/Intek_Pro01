'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Palette, Plus, Edit2, Trash2, Eye } from 'lucide-react';
import { useFirebase } from '@/lib/firebase/FirebaseProvider';

export default function AdminTemplatesPage() {
  const router = useRouter();
  const { user, loading, isAdmin } = useFirebase();
  const [templates, setTemplates] = useState<any[]>([
    { id: 1, name: 'Baby Birthday Design-1', category: 'Birthday', image: 'https://images.unsplash.com/photo-1609291203735-75e5c4e97b77?w=300&h=300&fit=crop', price: 2500 },
    { id: 2, name: 'Wedding Invitation', category: 'Wedding', image: 'https://images.unsplash.com/photo-1517048679383-033189eb973b?w=300&h=300&fit=crop', price: 5000 },
    { id: 3, name: 'Business Card', category: 'Business', image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=300&h=300&fit=crop', price: 2000 },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', category: '', price: '' });

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      router.push('/admin');
    }
  }, [user, loading, isAdmin, router]);

  if (loading || !isAdmin) {
    return null;
  }

  const handleAddTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    // Would save to Firestore in real app
    setShowForm(false);
    setFormData({ name: '', category: '', price: '' });
  };

  const handleDeleteTemplate = (id: number) => {
    setTemplates(templates.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-8">
            <h1 className="heading-futuristic text-4xl">
              <Palette className="inline mr-3" size={32} />
              Template Management
            </h1>
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-primary inline-flex items-center gap-2"
            >
              <Plus size={20} />
              Add Template
            </button>
          </div>

          {/* Add Template Form */}
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-glow p-8 mb-8"
            >
              <h2 className="heading-futuristic text-2xl mb-6">Add New Template</h2>
              <form onSubmit={handleAddTemplate} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white-soft/80 font-rajdhani mb-2">
                      Template Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-white-soft/80 font-rajdhani mb-2">
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft"
                      required
                    >
                      <option value="">Select Category</option>
                      <option value="Birthday">Birthday</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Business">Business</option>
                      <option value="Events">Events</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white-soft/80 font-rajdhani mb-2">
                      Price
                    </label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-white-soft/80 font-rajdhani mb-2">
                      Image URL
                    </label>
                    <input
                      type="url"
                      className="w-full px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft"
                      placeholder="https://..."
                    />
                  </div>
                </div>

                <div className="flex gap-4">
                  <button type="submit" className="btn-primary">
                    Save Template
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* Templates Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {templates.map((template, idx) => (
              <motion.div
                key={template.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="card-glow overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={template.image}
                    alt={template.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
                </div>

                <div className="p-6">
                  <span className="text-cyan-primary text-xs font-rajdhani">{template.category}</span>
                  <h3 className="heading-futuristic text-lg mt-2 mb-2">{template.name}</h3>
                  <p className="text-cyan-primary font-rajdhani font-bold text-lg mb-4">
                    Rs. {template.price.toLocaleString()}
                  </p>

                  <div className="flex gap-2">
                    <button className="flex-1 btn-secondary text-sm inline-flex items-center justify-center gap-2">
                      <Eye size={16} /> Preview
                    </button>
                    <button className="flex-1 btn-secondary text-sm inline-flex items-center justify-center gap-2">
                      <Edit2 size={16} /> Edit
                    </button>
                    <button
                      onClick={() => handleDeleteTemplate(template.id)}
                      className="btn-secondary text-sm p-3"
                    >
                      <Trash2 size={16} className="text-red-400" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
