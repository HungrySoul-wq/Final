"use client";

import './globals.css';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { ShoppingCart, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'sonner';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const cart = useStore((state) => state.cart);

  return (
    <html lang="ru">
      <body className="min-h-screen bg-[#0a0a0a] text-white selection:bg-primary selection:text-black">
        <nav className="flex justify-between items-center p-6 border-b border-white/10 sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-md z-50">
          <Link href="/" className="text-2xl font-black italic tracking-tighter hover:opacity-80 transition-opacity">
            LIME<span className="text-primary">NIGHT</span>
          </Link>

          <div className="flex gap-6 items-center">
            
            
            <div className="flex items-center gap-4">
              <Link href="/cart" className="relative p-2 hover:bg-white/5 rounded-full transition-colors group">
                <ShoppingCart className="w-6 h-6 group-hover:text-primary transition-colors text-white" />
                <AnimatePresence>
                  {cart.length > 0 && (
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1 bg-primary text-black text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#0a0a0a]"
                    >
                      {cart.length}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>

              <Link href="/admin">
                <div className="bg-primary text-black p-3 px-6 rounded-full hover:scale-105 transition-transform flex items-center justify-center cursor-pointer shadow-[0_0_20px_rgba(163,230,53,0.3)]">
                  <LayoutDashboard className="w-6 h-6" />
                </div>
              </Link>
            </div>
          </div>
        </nav>

        <div className="relative">
          {children}
        </div>

        <footer className="p-10 border-t border-white/5 text-center">
          <p className="text-[10px] text-white/20 tracking-[0.5em] uppercase">
            © 2026 LIME NIGHT DIGITAL CONCEPT
          </p>
        </footer>
        
        <Toaster theme="dark" position="bottom-right" richColors />
      </body>
    </html>
  );
}