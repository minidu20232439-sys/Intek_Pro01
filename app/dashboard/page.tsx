'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Package, MessageSquare, Settings, LogOut } from 'lucide-react';
import { useFirebase } from '@/lib/firebase/FirebaseProvider';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';

export default function CustomerDashboard() {
  const router = useRouter();
  const { user, loading } = useFirebase();
  const [activeTab, setActiveTab] = useState('orders');

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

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

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  const mockOrders = [
    {
      id: 'ORD-001',
      product: 'Baby Birthday Design-1',
      status: 'Pending',
      date: '2024-01-15',
      amount: 2500,
      paymentStatus: 'Awaiting Payment',
    },
    {
      id: 'ORD-002',
      product: 'Wedding Invitation Card',
      status: 'Completed',
      date: '2024-01-10',
      amount: 5000,
      paymentStatus: 'Confirmed',
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 card-glow p-6"
        >
          <div>
            <h1 className="heading-futuristic text-3xl md:text-4xl mb-2">
              Welcome, <span className="text-gradient">{user?.displayName || 'User'}</span>
            </h1>
            <p className="text-white-soft/70">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="btn-secondary mt-4 md:mt-0 inline-flex items-center gap-2"
          >
            <LogOut size={20} />
            Logout
          </button>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex gap-4 mb-8 overflow-x-auto pb-2"
        >
          {[
            { id: 'orders', label: 'My Orders', icon: Package },
            { id: 'messages', label: 'Messages', icon: MessageSquare },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-cyan-primary text-dark-bg font-bold'
                    : 'card-glow text-white-soft/70 hover:text-cyan-primary'
                }`}
              >
                <Icon size={20} />
                {tab.label}
              </button>
            );
          })}
        </motion.div>

        {/* Tab Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h2 className="heading-futuristic text-2xl mb-6">Your Orders</h2>
              {mockOrders.length > 0 ? (
                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div key={order.id} className="card-glow p-6">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                          <p className="text-cyan-primary font-rajdhani text-sm mb-1">
                            {order.id}
                          </p>
                          <h3 className="heading-futuristic text-lg mb-2">{order.product}</h3>
                          <p className="text-white-soft/70 text-sm">
                            Order Date: {new Date(order.date).toLocaleDateString()}
                          </p>
                        </div>

                        <div className="flex flex-col items-start md:items-end gap-2">
                          <span className={`px-3 py-1 rounded-full text-sm font-rajdhani ${
                            order.status === 'Completed'
                              ? 'bg-green-500/20 text-green-200'
                              : 'bg-yellow-500/20 text-yellow-200'
                          }`}>
                            {order.status}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-sm font-rajdhani ${
                            order.paymentStatus === 'Confirmed'
                              ? 'bg-green-500/20 text-green-200'
                              : 'bg-red-500/20 text-red-200'
                          }`}>
                            {order.paymentStatus}
                          </span>
                          <p className="text-cyan-primary font-rajdhani font-bold">
                            Rs. {order.amount.toLocaleString()}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-cyan-primary/10 flex gap-3">
                        <Link href={`/order/${order.id}`} className="btn-secondary text-sm">
                          View Details
                        </Link>
                        {order.paymentStatus === 'Awaiting Payment' && (
                          <Link href={`/payment/${order.id}`} className="btn-primary text-sm">
                            Upload Receipt
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="card-glow p-12 text-center">
                  <p className="text-white-soft/70 mb-4">No orders yet</p>
                  <Link href="/shop" className="btn-primary inline-flex items-center gap-2">
                    <Package size={20} />
                    Start Shopping
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* Messages Tab */}
          {activeTab === 'messages' && (
            <div className="space-y-4">
              <h2 className="heading-futuristic text-2xl mb-6">Your Messages</h2>
              <Link
                href="/messages"
                className="card-glow p-6 block hover:border-cyan-primary/50 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="heading-futuristic text-lg">Go to Chat</h3>
                    <p className="text-white-soft/70 text-sm">View all your conversations</p>
                  </div>
                  <MessageSquare className="text-cyan-primary" size={24} />
                </div>
              </Link>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl">
              <h2 className="heading-futuristic text-2xl mb-6">Account Settings</h2>
              <div className="card-glow p-6 space-y-6">
                <div>
                  <label className="block text-white-soft/80 font-rajdhani mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    defaultValue={user?.displayName || ''}
                    className="w-full px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg text-white-soft"
                    disabled
                  />
                </div>

                <div>
                  <label className="block text-white-soft/80 font-rajdhani mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue={user?.email || ''}
                    className="w-full px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg text-white-soft"
                    disabled
                  />
                </div>

                <div className="pt-4">
                  <p className="text-white-soft/70 text-sm">
                    Contact us at{' '}
                    <a href="mailto:support@intek.lk" className="text-cyan-primary hover:text-blue-neon">
                      support@intek.lk
                    </a>
                    {' '}to update your information
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
