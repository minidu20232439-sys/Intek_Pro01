'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Package, CreditCard, MessageSquare, Palette, BarChart3, LogOut, ArrowRight } from 'lucide-react';
import { useFirebase } from '@/lib/firebase/FirebaseProvider';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';

export default function AdminDashboard() {
  const router = useRouter();
  const { user, loading, isAdmin } = useFirebase();
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      router.push('/admin');
    }
  }, [user, loading, isAdmin, router]);

  if (loading || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-cyan-primary text-2xl font-orbitron">
          Loading...
        </div>
      </div>
    );
  }

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  const stats = [
    { icon: Package, label: 'Total Orders', value: '156', trend: '+12%' },
    { icon: CreditCard, label: 'Revenue', value: 'Rs. 4.2L', trend: '+8%' },
    { icon: MessageSquare, label: 'Messages', value: '23', trend: '+5 new' },
    { icon: Palette, label: 'Templates', value: '45', trend: '+3' },
  ];

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'orders', label: 'All Orders', icon: Package, href: '/admin/orders' },
    { id: 'payments', label: 'Payments', icon: CreditCard, href: '/admin/payments' },
    { id: 'messages', label: 'Messages', icon: MessageSquare, href: '/admin/messages' },
    { id: 'templates', label: 'Templates', icon: Palette, href: '/admin/templates' },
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
              Admin <span className="text-gradient">Dashboard</span>
            </h1>
            <p className="text-white-soft/70">Welcome, {user?.displayName || 'Admin'}</p>
          </div>
          <button
            onClick={handleLogout}
            className="btn-secondary mt-4 md:mt-0 inline-flex items-center gap-2"
          >
            <LogOut size={20} />
            Logout
          </button>
        </motion.div>

        {/* Menu */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex gap-2 mb-8 overflow-x-auto pb-2 flex-wrap"
        >
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <Link
                key={item.id}
                href={item.href || '#'}
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-cyan-primary text-dark-bg font-bold'
                    : 'card-glow text-white-soft/70 hover:text-cyan-primary'
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="card-glow p-6">
                <div className="flex items-start justify-between mb-4">
                  <Icon className="text-cyan-primary" size={28} />
                  <span className="text-green-400 text-sm font-rajdhani">{stat.trend}</span>
                </div>
                <p className="text-white-soft/70 text-sm mb-1">{stat.label}</p>
                <p className="heading-futuristic text-3xl">{stat.value}</p>
              </div>
            );
          })}
        </motion.div>

        {/* Overview Tab Content */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-8"
          >
            {/* Recent Orders */}
            <div className="card-glow p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="heading-futuristic text-2xl">Recent Orders</h2>
                <Link
                  href="/admin/orders"
                  className="inline-flex items-center gap-2 text-cyan-primary hover:text-blue-neon transition-colors"
                >
                  View All <ArrowRight size={18} />
                </Link>
              </div>

              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-dark-navy/50 rounded-lg border border-cyan-primary/10">
                    <div>
                      <p className="font-rajdhani font-bold">Order #ORD-{String(100 + i).padStart(3, '0')}</p>
                      <p className="text-white-soft/70 text-sm">Baby Birthday Design - Pending</p>
                    </div>
                    <div className="text-right">
                      <p className="text-cyan-primary font-bold">Rs. 2,500</p>
                      <span className="text-yellow-400 text-xs px-2 py-1 bg-yellow-400/10 rounded">
                        Awaiting Payment
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending Payments */}
            <div className="card-glow p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="heading-futuristic text-2xl">Pending Payment Receipts</h2>
                <Link
                  href="/admin/payments"
                  className="inline-flex items-center gap-2 text-cyan-primary hover:text-blue-neon transition-colors"
                >
                  View All <ArrowRight size={18} />
                </Link>
              </div>

              <div className="space-y-3">
                {[1, 2].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-dark-navy/50 rounded-lg border border-cyan-primary/10">
                    <div>
                      <p className="font-rajdhani font-bold">Receipt from Order #ORD-{String(100 + i).padStart(3, '0')}</p>
                      <p className="text-white-soft/70 text-sm">Uploaded: 2 hours ago</p>
                    </div>
                    <button className="btn-primary text-sm">
                      Review Receipt
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Unread Messages */}
            <div className="card-glow p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="heading-futuristic text-2xl">Unread Messages</h2>
                <Link
                  href="/admin/messages"
                  className="inline-flex items-center gap-2 text-cyan-primary hover:text-blue-neon transition-colors"
                >
                  View All <ArrowRight size={18} />
                </Link>
              </div>

              <div className="space-y-3">
                {[1, 2].map((i) => (
                  <div key={i} className="p-4 bg-dark-navy/50 rounded-lg border border-cyan-primary/10">
                    <p className="font-rajdhani font-bold mb-2">User #{100 + i}</p>
                    <p className="text-white-soft/80 text-sm mb-3">
                      "Hi! I have a question about my recent order..."
                    </p>
                    <button className="btn-secondary text-sm">
                      Reply
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
