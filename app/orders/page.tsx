'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useFirebase } from '@/lib/firebase/FirebaseProvider';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Package } from 'lucide-react';

export default function OrdersPage() {
  const router = useRouter();
  const { user, loading } = useFirebase();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return null;
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="heading-futuristic text-5xl md:text-6xl mb-4">
            <span className="text-gradient">MY ORDERS</span>
          </h1>
          <p className="text-white-soft/70 mb-12 text-lg">
            View and manage all your orders
          </p>

          <div className="card-glow p-12 max-w-2xl mx-auto mb-8">
            <Package className="text-cyan-primary mx-auto mb-4" size={48} />
            <p className="text-white-soft/70 mb-6">
              Go to your dashboard to view all your orders and their status
            </p>
            <Link href="/dashboard" className="btn-primary inline-flex items-center gap-2">
              <Package size={20} />
              Go to Dashboard
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
