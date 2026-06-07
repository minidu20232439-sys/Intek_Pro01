'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, CheckCircle, AlertCircle, Download, ArrowLeft } from 'lucide-react';
import { useFirebase } from '@/lib/firebase/FirebaseProvider';

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { user, loading } = useFirebase();
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
      return;
    }

    // Mock order data
    setOrder({
      id: params.id,
      product: 'Baby Birthday Design-1',
      status: 'Confirmed',
      paymentStatus: 'Awaiting Payment',
      date: '2024-01-15',
      amount: 2500,
      bankDetails: {
        bankName: 'Bank of Ceylon',
        accountName: 'Intek Lankan Solution',
        accountNumber: '1234567890',
        branchCode: 'COL001',
      },
      timeline: [
        { step: 'Order Placed', status: 'completed', date: '2024-01-15 10:30 AM' },
        { step: 'Approved by Admin', status: 'completed', date: '2024-01-15 11:00 AM' },
        { step: 'Payment Pending', status: 'current', date: 'Awaiting Receipt Upload' },
        { step: 'Confirm Payment', status: 'pending', date: 'After receipt verification' },
        { step: 'Design & Delivery', status: 'pending', date: 'Within 24-48 hours' },
      ],
    });
  }, [user, loading, router, params.id]);

  if (loading || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-cyan-primary text-2xl font-orbitron">
          Loading...
        </div>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-400" size={24} />;
      case 'current':
        return <Clock className="text-cyan-primary animate-spin" size={24} />;
      default:
        return <AlertCircle className="text-gray-500" size={24} />;
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-cyan-primary hover:text-blue-neon transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card-glow p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <p className="text-cyan-primary text-sm font-rajdhani mb-2">{order.id}</p>
              <h1 className="heading-futuristic text-3xl md:text-4xl">
                {order.product}
              </h1>
            </div>
            <div className="text-right">
              <p className="text-white-soft/70 text-sm mb-1">Total Amount</p>
              <p className="text-4xl font-bold text-cyan-primary">
                Rs. {order.amount.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-white-soft/70 text-sm">Status</p>
              <p className="font-rajdhani font-bold text-green-400">{order.status}</p>
            </div>
            <div>
              <p className="text-white-soft/70 text-sm">Payment</p>
              <p className="font-rajdhani font-bold text-yellow-400">{order.paymentStatus}</p>
            </div>
            <div>
              <p className="text-white-soft/70 text-sm">Order Date</p>
              <p className="font-rajdhani font-bold">{order.date}</p>
            </div>
            <div>
              <p className="text-white-soft/70 text-sm">Delivery</p>
              <p className="font-rajdhani font-bold text-cyan-primary">24-48h</p>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card-glow p-8 mb-8"
        >
          <h2 className="heading-futuristic text-2xl mb-8">Order Timeline</h2>
          <div className="space-y-6">
            {order.timeline.map((step: any, idx: number) => (
              <div key={idx} className="flex gap-6">
                <div className="flex flex-col items-center">
                  {getStatusIcon(step.status)}
                  {idx !== order.timeline.length - 1 && (
                    <div
                      className={`w-1 h-12 my-2 ${
                        step.status === 'completed'
                          ? 'bg-green-400'
                          : step.status === 'current'
                          ? 'bg-cyan-primary'
                          : 'bg-gray-600'
                      }`}
                    />
                  )}
                </div>
                <div className="pb-6">
                  <p className="heading-futuristic text-lg">{step.step}</p>
                  <p className="text-white-soft/70 text-sm">{step.date}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Payment Section */}
        {order.paymentStatus === 'Awaiting Payment' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card-glow p-8 border-2 border-yellow-500/30"
          >
            <h2 className="heading-futuristic text-2xl mb-6">Bank Transfer Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <p className="text-white-soft/70 text-sm mb-2">Bank Name</p>
                <p className="heading-futuristic text-xl">{order.bankDetails.bankName}</p>
              </div>
              <div>
                <p className="text-white-soft/70 text-sm mb-2">Account Name</p>
                <p className="heading-futuristic text-xl">{order.bankDetails.accountName}</p>
              </div>
              <div>
                <p className="text-white-soft/70 text-sm mb-2">Account Number</p>
                <p className="font-mono text-lg text-cyan-primary">{order.bankDetails.accountNumber}</p>
              </div>
              <div>
                <p className="text-white-soft/70 text-sm mb-2">Branch Code</p>
                <p className="font-mono text-lg text-cyan-primary">{order.bankDetails.branchCode}</p>
              </div>
            </div>

            <div className="bg-dark-navy/50 p-6 rounded-lg mb-8">
              <p className="text-white-soft/80 mb-4">
                Please transfer the amount and upload the receipt to confirm your payment. This will help us verify and process your order quickly.
              </p>
              <Link
                href={`/payment/${order.id}`}
                className="btn-primary inline-flex items-center gap-2"
              >
                <Upload size={20} />
                Upload Payment Receipt
              </Link>
            </div>
          </motion.div>
        )}

        {order.paymentStatus === 'Confirmed' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card-glow p-8 border-2 border-green-500/30 bg-green-500/5"
          >
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="text-green-400" size={28} />
              <h2 className="heading-futuristic text-2xl text-green-400">Payment Confirmed</h2>
            </div>
            <p className="text-white-soft/80 mb-4">
              Your payment has been verified. Our team is now working on your design. You'll receive your files within 24-48 hours.
            </p>
            <div className="space-y-2">
              <p className="text-cyan-primary">Admin Confirmation Receipt:</p>
              <button className="btn-secondary inline-flex items-center gap-2">
                <Download size={20} />
                Download Receipt
              </button>
            </div>
          </motion.div>
        )}

        {/* Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="card-glow p-6 mt-8 text-center"
        >
          <p className="text-white-soft/70 mb-4">
            Need help? Contact our support team or message us directly
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:support@intek.lk" className="btn-secondary">
              Email Support
            </a>
            <Link href="/messages" className="btn-primary">
              Send a Message
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

import { Upload } from 'lucide-react';
