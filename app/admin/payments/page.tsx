'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CreditCard, Eye, Check, X } from 'lucide-react';
import { useFirebase } from '@/lib/firebase/FirebaseProvider';

export default function AdminPaymentsPage() {
  const router = useRouter();
  const { user, loading, isAdmin } = useFirebase();
  const [selectedReceipt, setSelectedReceipt] = useState<any>(null);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      router.push('/admin');
    }
  }, [user, loading, isAdmin, router]);

  if (loading || !isAdmin) {
    return null;
  }

  const mockReceipts = [
    { id: 'REC-001', orderId: 'ORD-001', customer: 'John Doe', amount: 2500, uploadedAt: '2024-01-15 10:30 AM', status: 'Pending', image: 'https://images.unsplash.com/photo-1579621970563-ebec5855d671?w=300&h=300&fit=crop' },
    { id: 'REC-002', orderId: 'ORD-004', customer: 'Alice Johnson', amount: 3000, uploadedAt: '2024-01-15 09:15 AM', status: 'Pending', image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=300&h=300&fit=crop' },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="heading-futuristic text-4xl mb-8">
            <CreditCard className="inline mr-3" size={32} />
            Payment Receipt Review
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Receipt List */}
            <div className="lg:col-span-2 space-y-4">
              {mockReceipts.map((receipt, idx) => (
                <motion.div
                  key={receipt.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setSelectedReceipt(receipt)}
                  className={`card-glow p-6 cursor-pointer transition-all ${
                    selectedReceipt?.id === receipt.id ? 'ring-2 ring-cyan-primary' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-cyan-primary font-rajdhani text-sm">{receipt.id} • {receipt.orderId}</p>
                      <h3 className="heading-futuristic text-lg mt-1">{receipt.customer}</h3>
                      <p className="text-white-soft/70 text-sm">Uploaded: {receipt.uploadedAt}</p>
                    </div>
                    <span className="px-3 py-1 bg-yellow-500/20 text-yellow-200 rounded-full text-xs font-rajdhani">
                      {receipt.status}
                    </span>
                  </div>

                  <p className="text-cyan-primary font-bold text-xl">Rs. {receipt.amount.toLocaleString()}</p>
                </motion.div>
              ))}
            </div>

            {/* Preview & Actions */}
            {selectedReceipt && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="card-glow p-6 h-fit sticky top-24"
              >
                <h3 className="heading-futuristic text-xl mb-4">Review Receipt</h3>

                <div className="mb-6">
                  <img
                    src={selectedReceipt.image}
                    alt="Receipt"
                    className="w-full rounded-lg border border-cyan-primary/20"
                  />
                </div>

                <div className="space-y-3 mb-6">
                  <div>
                    <p className="text-white-soft/70 text-sm">Order ID</p>
                    <p className="font-rajdhani font-bold">{selectedReceipt.orderId}</p>
                  </div>
                  <div>
                    <p className="text-white-soft/70 text-sm">Customer</p>
                    <p className="font-rajdhani font-bold">{selectedReceipt.customer}</p>
                  </div>
                  <div>
                    <p className="text-white-soft/70 text-sm">Amount</p>
                    <p className="text-cyan-primary font-rajdhani font-bold text-xl">
                      Rs. {selectedReceipt.amount.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full btn-primary inline-flex items-center justify-center gap-2">
                    <Check size={20} />
                    Confirm Payment
                  </button>
                  <button className="w-full btn-secondary inline-flex items-center justify-center gap-2">
                    <X size={20} />
                    Reject Receipt
                  </button>
                  <button className="w-full btn-secondary inline-flex items-center justify-center gap-2">
                    <Eye size={20} />
                    View Full Size
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {mockReceipts.length === 0 && (
            <div className="text-center py-12 card-glow p-8">
              <p className="text-white-soft/70">No pending payment receipts</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
