"use client";
import { useEffect, useState } from 'react';
import { useStore } from '@/store/useStore';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, CheckCircle2, Send, CreditCard } from 'lucide-react';
import { toast } from 'sonner';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, createOrder } = useStore();
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });

  useEffect(() => { setMounted(true); }, []);

  const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) return toast.error("FILL ALL FIELDS");
    
    createOrder({ items: cart, total: total, customer: formData });
    setView('success');
  };

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-[#050505] text-white p-8 pt-32 relative overflow-hidden">
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <motion.div animate={{ opacity: [0.05, 0.1, 0.05] }} transition={{ duration: 5, repeat: Infinity }} 
          className="absolute -top-20 -right-20 w-96 h-96 bg-[#a3e635] blur-[120px] rounded-full" />
      </div>

      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="mb-12">
          <button onClick={() => view === 'checkout' ? setView('cart') : null} className="text-white/40 uppercase text-[10px] tracking-[0.3em] flex items-center gap-2 hover:text-white transition-colors">
            {view === 'checkout' ? <><ArrowLeft size={14}/> BACK TO BAG</> : <Link href="/" className="flex items-center gap-2"><ArrowLeft size={14}/> CONTINUE SHOPPING</Link>}
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {view === 'cart' && (
                <motion.div key="cart" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-6">
                  <h1 className="text-6xl font-black uppercase italic tracking-tighter mb-10">YOUR <span className="text-[#a3e635]">BAG</span></h1>
                  <AnimatePresence mode="popLayout">
                    {cart.map((item) => (
                      <motion.div layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, x: -50 }} key={item.id}
                        className="flex gap-6 bg-white/5 p-6 rounded-[2.5rem] border border-white/5 items-center">
                        <div className="w-32 h-32 bg-white rounded-3xl p-4 shrink-0"><img src={item.image} className="h-full w-full object-contain mix-blend-multiply" /></div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <h3 className="font-bold uppercase text-sm max-w-[200px]">{item.title}</h3>
                            <button onClick={() => removeFromCart(item.id)} className="text-white/20 hover:text-red-500"><Trash2 size={18}/></button>
                          </div>
                          <div className="flex justify-between items-end mt-6">
                            <div className="flex items-center gap-4 bg-black/40 rounded-xl px-3 py-1 border border-white/10">
                              <button onClick={() => updateQuantity(item.id, -1)}><Minus size={14}/></button>
                              <span className="font-mono font-bold">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)}><Plus size={14}/></button>
                            </div>
                            <span className="text-2xl font-black text-[#a3e635] font-mono">${(item.price * (item.quantity || 1)).toFixed(2)}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {cart.length === 0 && <div className="py-20 text-center opacity-10"><ShoppingBag size={80} className="mx-auto"/><p className="mt-4 font-black uppercase tracking-widest">Empty</p></div>}
                </motion.div>
              )}

              {view === 'checkout' && (
                <motion.div key="checkout" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                  <h1 className="text-6xl font-black uppercase italic tracking-tighter">CHECKOUT</h1>
                  <div className="space-y-4 max-w-md">
                    <input className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-[#a3e635]" placeholder="NAME" onChange={e => setFormData({...formData, name: e.target.value})} />
                    <input className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-[#a3e635]" placeholder="PHONE" onChange={e => setFormData({...formData, phone: e.target.value})} />
                    <textarea className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-[#a3e635] min-h-[120px]" placeholder="ADDRESS" onChange={e => setFormData({...formData, address: e.target.value})} />
                  </div>
                </motion.div>
              )}

              {view === 'success' && (
                <motion.div key="success" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-20">
                  <CheckCircle2 size={100} className="text-[#a3e635] mx-auto mb-6" />
                  <h2 className="text-5xl font-black uppercase italic">ORDER PLACED!</h2>
                  <Link href="/" className="inline-block mt-10 bg-[#a3e635] text-black px-10 py-4 rounded-xl font-bold uppercase tracking-widest">Back to shop</Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {view !== 'success' && (
            <div className="lg:col-span-4">
              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 sticky top-32">
                <div className="flex justify-between items-end mb-8">
                  <span className="text-[10px] font-black uppercase text-white/40">Total Amount</span>
                  <AnimatePresence mode="wait">
                    <motion.span key={total} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-4xl font-black text-[#a3e635] font-mono italic">
                      ${total.toFixed(2)}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <button onClick={() => view === 'cart' ? setView('checkout') : handleOrderSubmit(new Event('submit') as any)} 
                  disabled={cart.length === 0}
                  className="w-full bg-[#a3e635] text-black py-6 rounded-2xl font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-20">
                  {view === 'cart' ? <>PROCEED <CreditCard size={18}/></> : <>CONFIRM <Send size={18}/></>}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}