'use client';

import { useState, useEffect } from 'react';
import { ThemeProvider } from 'next-themes';
import FirebaseProvider from '@/lib/firebase/FirebaseProvider';

export function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <FirebaseProvider>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
        {mounted ? children : <div style={{ visibility: 'hidden' }}>{children}</div>}
      </ThemeProvider>
    </FirebaseProvider>
  );
}