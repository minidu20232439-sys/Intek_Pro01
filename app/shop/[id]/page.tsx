'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Share2, ArrowLeft } from 'lucide-react';
import { useFirebase } from '@/lib/firebase/FirebaseProvider';

// Mock product data
const mockProducts: Record<string, any> = {
  '1': {
    id: 1,
    name: 'Baby Birthday Design-1',
    category: 'Graphic Design',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1609291203735-75e5c4e97b77?w=800&h=800&fit=crop',
    description: 'A beautiful and colorful baby birthday design perfect for your little one\'s special day. Includes customizable text and vibrant illustrations.',
    details: [
      'High-resolution design files',
      'Editable templates included',
      'Fast turnaround time',
      'Custom text options',
    ],
    rating: 4.8,
    reviews: 24,
  },
  '2': {
    id: 2,
    name: 'Baby birthday design-2',
    category: 'Graphic Design',
    price: 2800,
    image: 'https://images.unsplash.com/photo-1627873649417-ab67d25b90d0?w=800&h=800&fit=crop',
    description: 'Modern and elegant baby birthday design with premium finishes. Perfect for printing on cards, posters, or digital sharing.',
    details: [
      'Premium design quality',
      'Multiple format options',
      'Professional illustrations',
      'Quick customization',
    ],
    rating: 4.9,
    reviews: 31,
  },
};

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { user, loading } = useFirebase();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const product = mockProducts[params.id] || mockProducts['1'];

  const handleAddToCart = async () => {
    if (!user) {
      router.push('/login');
      return;
    }
    
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleOrderNow = async () => {
    if (!user) {
      router.push('/login');
      return;
    }
    router.push('/orders');
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-cyan-primary hover:text-blue-neon transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          Back to Shop
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="card-glow p-6 h-fit"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full rounded-lg"
            />
            <div className="flex gap-3 mt-6">
              <button className="flex-1 btn-secondary inline-flex items-center justify-center gap-2">
                <Heart size={20} />
                Save
              </button>
              <button className="flex-1 btn-secondary inline-flex items-center justify-center gap-2">
                <Share2 size={20} />
                Share
              </button>
            </div>
          </motion.div>

          {/* Details Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Category & Title */}
            <div>
              <span className="text-cyan-primary text-sm font-rajdhani tracking-wider">
                {product.category}
              </span>
              <h1 className="heading-futuristic text-4xl md:text-5xl mt-2 mb-4">
                {product.name}
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-cyan-primary text-lg">
                      {i < Math.floor(product.rating) ? '★' : '☆'}
                    </span>
                  ))}
                </div>
                <span className="text-white-soft/70">({product.reviews} reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="card-glow p-6">
              <p className="text-white-soft/70 text-sm mb-2">Price</p>
              <p className="text-5xl font-bold text-cyan-primary">
                Rs. {product.price.toLocaleString()}
              </p>
            </div>

            {/* Description */}
            <div>
              <h3 className="heading-futuristic text-lg mb-3">About this design</h3>
              <p className="text-white-soft/80 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Features */}
            <div>
              <h3 className="heading-futuristic text-lg mb-3">What's Included</h3>
              <ul className="space-y-2">
                {product.details.map((detail: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-3 text-white-soft/80">
                    <span className="text-cyan-primary mt-1">✓</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="text-white-soft/70 font-rajdhani">Quantity:</label>
                <div className="flex items-center border border-cyan-primary/30 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-cyan-primary hover:bg-cyan-primary/10"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 text-white-soft">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-cyan-primary hover:bg-cyan-primary/10"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={handleAddToCart}
                  className="btn-secondary inline-flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={20} />
                  {addedToCart ? 'Added!' : 'Add to Cart'}
                </button>
                <button
                  onClick={handleOrderNow}
                  className="btn-primary inline-flex items-center justify-center gap-2"
                >
                  Order Now
                </button>
              </div>

              {!loading && !user && (
                <div className="p-4 bg-blue-neon/10 border border-blue-neon/30 rounded-lg">
                  <p className="text-white-soft/80 text-sm">
                    <Link href="/login" className="text-cyan-primary hover:text-blue-neon">
                      Sign in
                    </Link>
                    {' '}to place an order
                  </p>
                </div>
              )}
            </div>

            {/* Additional Info */}
            <div className="card-glow p-6 space-y-3">
              <div>
                <p className="text-white-soft/70 text-sm">Delivery Time</p>
                <p className="text-white-soft font-rajdhani">24-48 Hours</p>
              </div>
              <div>
                <p className="text-white-soft/70 text-sm">Support</p>
                <p className="text-white-soft font-rajdhani">Live Chat Available</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
