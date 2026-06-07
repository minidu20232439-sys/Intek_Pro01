'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useFirebase } from '@/lib/firebase/FirebaseProvider';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, loading, isAdmin } = useFirebase();

  const handleLogout = async () => {
    await signOut(auth);
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '/customize', label: 'Customize' },
    { href: '/orders', label: 'Orders' },
    { href: '/messages', label: 'Messages' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-dark-navy/80 backdrop-blur-md border-b border-cyan-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="heading-futuristic text-2xl md:text-3xl text-gradient">
            ∎ INTEK
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white-soft hover:text-cyan-primary transition-colors duration-300 font-rajdhani"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {!loading ? (
              user ? (
                <>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      className="btn-secondary text-sm"
                    >
                      Admin
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="btn-primary text-sm"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link href="/login" className="btn-primary text-sm">
                  Sign In
                </Link>
              )
            ) : null}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-cyan-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-cyan-primary/20">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 text-white-soft hover:text-cyan-primary font-rajdhani"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex gap-2 flex-col">
              {!loading ? (
                user ? (
                  <>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        className="btn-secondary text-sm text-center"
                      >
                        Admin
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="btn-primary text-sm"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link href="/login" className="btn-primary text-sm text-center">
                    Sign In
                  </Link>
                )
              ) : null}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
