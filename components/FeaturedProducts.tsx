'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, Plus } from 'lucide-react';
import Link from 'next/link';

const mockFeaturedProducts = [
  {
    id: 1,
    name: 'Baby Birthday Design-1',
    category: 'Graphic Design',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1609291203735-75e5c4e97b77?w=400&h=400&fit=crop',
    description: 'Custom birthday design for your special one',
  },
  {
    id: 2,
    name: 'Photo Collage Design',
    category: 'Printing Service',
    price: 3000,
    image: 'https://images.unsplash.com/photo-1618694329456-9fe39e3c92ad?w=400&h=400&fit=crop',
    description: 'Beautiful photo collage layout with custom arrangement',
  },
  {
    id: 3,
    name: 'Wedding Invitation Card',
    category: 'Printing Service',
    price: 5000,
    image: 'https://images.unsplash.com/photo-1517048679383-033189eb973b?w=400&h=400&fit=crop',
    description: 'Elegant wedding invitation with premium finish',
  },
  {
    id: 4,
    name: 'Facebook Post Design',
    category: 'Social Media',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1587985064051-f4df80d9e0f3?w=400&h=400&fit=crop',
    description: 'Engaging social media post design',
  },
  {
    id: 5,
    name: 'Business Card Printing',
    category: 'Printing Service',
    price: 2000,
    image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=400&h=400&fit=crop',
    description: 'Professional business card with your branding',
  },
  {
    id: 6,
    name: 'Event Ticket Design',
    category: 'Graphic Design',
    price: 2200,
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=400&fit=crop',
    description: 'Custom event tickets with security features',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function FeaturedProducts() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="heading-futuristic text-4xl md:text-5xl mb-4">
          Featured <span className="text-gradient">Products</span>
        </h2>
        <p className="text-white-soft/70 text-lg">
          Discover our most popular designs and services
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {mockFeaturedProducts.map((product) => (
          <motion.div
            key={product.id}
            variants={itemVariants}
            className="card-glow overflow-hidden group"
          >
            {/* Image Container */}
            <div className="relative h-48 overflow-hidden bg-dark-navy/50">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <span className="text-cyan-primary text-xs font-rajdhani tracking-wider">
                  {product.category}
                </span>
                <button className="text-cyan-primary hover:text-blue-neon transition-colors">
                  <Plus size={20} />
                </button>
              </div>

              <h3 className="heading-futuristic text-lg mb-2 group-hover:text-gradient transition-all">
                {product.name}
              </h3>

              <p className="text-white-soft/60 text-sm mb-4">
                {product.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-cyan-primary font-rajdhani font-bold text-xl">
                  Rs. {product.price.toLocaleString()}
                </span>
                <Link
                  href={`/shop/${product.id}`}
                  className="btn-primary text-sm inline-flex items-center gap-2"
                >
                  <ShoppingCart size={16} />
                  Order
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <Link href="/shop" className="btn-secondary inline-flex items-center gap-2">
          View All Products <ArrowRight size={20} />
        </Link>
      </motion.div>
    </section>
  );
}

import { ArrowRight } from 'lucide-react';
