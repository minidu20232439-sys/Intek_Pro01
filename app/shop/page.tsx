'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Filter } from 'lucide-react';
import Link from 'next/link';

const mockProducts = [
  { id: 1, name: 'Baby Birthday Design-1', category: 'Graphic Design', price: 2500, image: 'https://images.unsplash.com/photo-1609291203735-75e5c4e97b77?w=300&h=300&fit=crop' },
  { id: 2, name: 'Baby birthday design-2', category: 'Graphic Design', price: 2800, image: 'https://images.unsplash.com/photo-1627873649417-ab67d25b90d0?w=300&h=300&fit=crop' },
  { id: 3, name: 'Photo Collage Design', category: 'Printing Service', price: 3000, image: 'https://images.unsplash.com/photo-1618694329456-9fe39e3c92ad?w=300&h=300&fit=crop' },
  { id: 4, name: 'Wedding Invitation Card', category: 'Printing Service', price: 5000, image: 'https://images.unsplash.com/photo-1517048679383-033189eb973b?w=300&h=300&fit=crop' },
  { id: 5, name: 'Farewell Design 2', category: 'Graphic Design', price: 2200, image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=300&h=300&fit=crop' },
  { id: 6, name: 'Facebook post design', category: 'Social Media', price: 1500, image: 'https://images.unsplash.com/photo-1587985064051-f4df80d9e0f3?w=300&h=300&fit=crop' },
  { id: 7, name: 'Business card Printing', category: 'Printing Service', price: 2000, image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=300&h=300&fit=crop' },
  { id: 8, name: 'Event Ticket Design', category: 'Graphic Design', price: 2200, image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300&h=300&fit=crop' },
  { id: 9, name: 'Certificate Design', category: 'Graphic Design', price: 1800, image: 'https://images.unsplash.com/photo-1614008375890-cb53b6c5f8d5?w=300&h=300&fit=crop' },
  { id: 10, name: 'Menu Card Design', category: 'Printing Service', price: 2500, image: 'https://images.unsplash.com/photo-1585521922965-93bdf5f72f2e?w=300&h=300&fit=crop' },
  { id: 11, name: 'Banner Design', category: 'Graphic Design', price: 3500, image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=300&fit=crop' },
  { id: 12, name: 'Book Cover Design', category: 'Printing Service', price: 4000, image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=300&h=300&fit=crop' },
];

const categories = ['All', 'Graphic Design', 'Printing Service', 'Social Media'];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = selectedCategory === 'All'
    ? mockProducts
    : mockProducts.filter((p) => p.category === selectedCategory);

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
            <span className="text-gradient">SHOP</span>
          </h1>
          <p className="text-white-soft/70 text-lg">
            Browse our collection of design and printing services
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters */}
          <div className="lg:w-48">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden w-full btn-secondary mb-4 inline-flex items-center justify-center gap-2"
            >
              <Filter size={20} /> Filters
            </button>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className={`${showFilters ? 'block' : 'hidden'} lg:block card-glow p-6`}
            >
              <h3 className="heading-futuristic mb-6">Categories</h3>
              <div className="space-y-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setShowFilters(false);
                    }}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                      selectedCategory === category
                        ? 'bg-cyan-primary text-dark-bg font-bold'
                        : 'text-white-soft/70 hover:text-cyan-primary border border-cyan-primary/20 hover:border-cyan-primary/50'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="card-glow overflow-hidden group h-full flex flex-col"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden bg-dark-navy/50">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-cyan-primary text-xs font-rajdhani tracking-wider mb-2">
                      {product.category}
                    </span>
                    <h3 className="heading-futuristic text-lg mb-2 group-hover:text-gradient transition-all line-clamp-2">
                      {product.name}
                    </h3>

                    <div className="mt-auto pt-4 border-t border-cyan-primary/10">
                      <div className="flex items-center justify-between">
                        <span className="text-cyan-primary font-rajdhani font-bold text-lg">
                          Rs. {product.price.toLocaleString()}
                        </span>
                        <Link
                          href={`/shop/${product.id}`}
                          className="btn-primary text-sm inline-flex items-center gap-2"
                        >
                          <ShoppingCart size={16} /> View
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-white-soft/70 text-lg">
                  No products found in this category
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
