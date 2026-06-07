'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, updateProfile } from 'firebase/auth';
import { auth, db } from '@/lib/firebase/config';
import { setDoc, doc } from 'firebase/firestore';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Phone } from 'lucide-react';

export default function SignUpPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoogleSignUp = async () => {
    try {
      setLoading(true);
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      
      // Create user document in Firestore
      await setDoc(doc(db, 'users', result.user.uid), {
        name: result.user.displayName || '',
        email: result.user.email,
        phone: '',
        createdAt: new Date(),
        role: 'customer',
      });
      
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Failed to sign up with Google');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      setError('');
      setLoading(true);

      // Create user in Firebase Auth
      const result = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      // Update user profile
      await updateProfile(result.user, {
        displayName: formData.name,
      });

      // Create user document in Firestore
      await setDoc(doc(db, 'users', result.user.uid), {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        createdAt: new Date(),
        role: 'customer',
      });

      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Failed to sign up');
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
              <span className="text-gradient">Create Account</span>
            </h1>
            <p className="text-white-soft/70">
              Join Intek Solution today
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
              <p className="text-red-200 text-sm">{error}</p>
            </div>
          )}

          {/* Email Form */}
          <form onSubmit={handleEmailSignUp} className="space-y-4 mb-6">
            <div>
              <label className="block text-white-soft/80 font-rajdhani mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-cyan-primary" size={20} />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors"
                  placeholder="Your name"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-white-soft/80 font-rajdhani mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-cyan-primary" size={20} />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-white-soft/80 font-rajdhani mb-2">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 text-cyan-primary" size={20} />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors"
                  placeholder="+94 70 123 4567"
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
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-white-soft/80 font-rajdhani mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-cyan-primary" size={20} />
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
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
              {loading ? 'Creating Account...' : 'Sign Up'}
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

          {/* Google Sign Up */}
          <button
            onClick={handleGoogleSignUp}
            disabled={loading}
            className="w-full btn-secondary mb-6 disabled:opacity-50"
          >
            Sign up with Google
          </button>

          {/* Sign In Link */}
          <p className="text-center text-white-soft/70">
            Already have an account?{' '}
            <Link href="/login" className="text-cyan-primary hover:text-blue-neon transition-colors">
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
