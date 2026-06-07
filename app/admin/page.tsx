'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signInWithPopup, signInWithEmailAndPassword, GoogleAuthProvider } from 'firebase/auth';
import { auth, db } from '@/lib/firebase/config';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const checkAdminStatus = async (uid: string): Promise<boolean> => {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      return userDoc.data()?.role === 'admin' || userDoc.data()?.isAdmin === true;
    } catch (err) {
      return false;
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      
      const isAdmin = await checkAdminStatus(result.user.uid);
      if (!isAdmin) {
        setError('You do not have admin privileges');
        return;
      }
      
      router.push('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || 'Failed to sign in with Google');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      const result = await signInWithEmailAndPassword(auth, email, password);
      
      const isAdmin = await checkAdminStatus(result.user.uid);
      if (!isAdmin) {
        setError('You do not have admin privileges');
        return;
      }
      
      router.push('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="card-glow p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="heading-futuristic text-3xl mb-2">
              <span className="text-gradient">Admin Portal</span>
            </h1>
            <p className="text-white-soft/70">
              Restricted access for administrators only
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
              <p className="text-red-200 text-sm">{error}</p>
            </div>
          )}

          {/* Email Form */}
          <form onSubmit={handleEmailSignIn} className="space-y-4 mb-6">
            <div>
              <label className="block text-white-soft/80 font-rajdhani mb-2">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-cyan-primary" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors"
                  placeholder="admin@intek.lk"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-white-soft/80 font-rajdhani mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-cyan-primary" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary mt-6 disabled:opacity-50"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-cyan-primary/20"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-dark-navy text-white-soft/50">OR</span>
            </div>
          </div>

          {/* Google Sign In */}
          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full btn-secondary mb-6 disabled:opacity-50"
          >
            Sign in with Google
          </button>

          {/* Back Link */}
          <p className="text-center text-white-soft/70">
            <Link href="/" className="text-cyan-primary hover:text-blue-neon transition-colors">
              Back to Home
            </Link>
          </p>
        </div>

        {/* Security Notice */}
        <div className="mt-8 text-center text-white-soft/50 text-xs">
          <p>🔒 This is a secure admin area. Unauthorized access is prohibited.</p>
        </div>
      </motion.div>
    </div>
  );
}
