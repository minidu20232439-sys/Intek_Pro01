'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Package, Filter, Download } from 'lucide-react';
import { useFirebase } from '@/lib/firebase/FirebaseProvider';

export default function AdminOrdersPage() {
  const router = useRouter();
  const { user, loading, isAdmin } = useFirebase();
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      router.push('/admin');
    }
  }, [user, loading, isAdmin, router]);

  if (loading || !isAdmin) {
    return null;
  }

  const mockOrders = [
    { id: 'ORD-001', product: 'Baby Birthday Design-1', customer: 'John Doe', status: 'Pending', amount: 2500, date: '2024-01-15', paymentStatus: 'Awaiting Receipt' },
    { id: 'ORD-002', product: 'Wedding Invitation', customer: 'Jane Smith', status: 'Confirmed', amount: 5000, date: '2024-01-14', paymentStatus: 'Confirmed' },
    { id: 'ORD-003', product: 'Business Card', customer: 'Bob Wilson', status: 'Completed', amount: 2000, date: '2024-01-13', paymentStatus: 'Confirmed' },
  ];

  const statuses = ['All', 'Pending', 'Confirmed', 'Completed'];
  const filtered = statusFilter === 'All' ? mockOrders : mockOrders.filter(o => o.status === statusFilter);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-8">
            <h1 className="heading-futuristic text-4xl"><Package className="inline mr-3" size={32} />All Orders</h1>
            <button className="btn-secondary inline-flex items-center gap-2">
              <Download size={20} /> Export
            </button>
          </div>

          {/* Filters */}
          <div className="card-glow p-4 mb-6">
            <div className="flex items-center gap-2 flex-wrap">
              <Filter size={18} className="text-cyan-primary" />
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    statusFilter === status
                      ? 'bg-cyan-primary text-dark-bg font-bold'
                      : 'bg-dark-navy/50 text-white-soft/70 border border-cyan-primary/20 hover:border-cyan-primary/50'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Orders Table */}
          <motion.div
            layout
            className="card-glow overflow-x-auto"
          >
            <table className="w-full">
              <thead>
                <tr className="border-b border-cyan-primary/20">
                  <th className="px-6 py-4 text-left text-cyan-primary font-rajdhani">Order ID</th>
                  <th className="px-6 py-4 text-left text-cyan-primary font-rajdhani">Product</th>
                  <th className="px-6 py-4 text-left text-cyan-primary font-rajdhani">Customer</th>
                  <th className="px-6 py-4 text-left text-cyan-primary font-rajdhani">Status</th>
                  <th className="px-6 py-4 text-left text-cyan-primary font-rajdhani">Payment</th>
                  <th className="px-6 py-4 text-left text-cyan-primary font-rajdhani">Amount</th>
                  <th className="px-6 py-4 text-left text-cyan-primary font-rajdhani">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order, idx) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="border-b border-cyan-primary/10 hover:bg-dark-navy/30 transition-colors"
                  >
                    <td className="px-6 py-4 text-cyan-primary font-rajdhani">{order.id}</td>
                    <td className="px-6 py-4 text-white-soft">{order.product}</td>
                    <td className="px-6 py-4 text-white-soft/70">{order.customer}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-rajdhani ${
                        order.status === 'Completed' ? 'bg-green-500/20 text-green-200' :
                        order.status === 'Confirmed' ? 'bg-blue-500/20 text-blue-200' :
                        'bg-yellow-500/20 text-yellow-200'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">{order.paymentStatus}</td>
                    <td className="px-6 py-4 text-cyan-primary font-bold">Rs. {order.amount}</td>
                    <td className="px-6 py-4">
                      <button className="btn-primary text-xs">View</button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
