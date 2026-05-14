"use client";
import { useParams, useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { ChevronLeft, ShoppingBag, ShieldCheck, Zap, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function ShopItemPage() {
  const { id } = useParams();
  const router = useRouter();
  const { products, addToCart } = useStore();

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center space-y-6">
        <h1 className="text-[#a3e635] font-black uppercase italic text-5xl tracking-tighter">404 // NOT FOUND</h1>
        <button 
          onClick={() => router.push('/')}
          className="bg-white/5 border border-white/10 px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#a3e635] hover:text-black transition-all"
        >
          Return to Archive
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-20 px-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#a3e635]/5 blur-[150px] -z-10 rounded-full" />
      
      <div className="max-w-[1400px] mx-auto">
        <motion.button 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.push('/')}
          className="flex items-center gap-4 text-white/30 hover:text-[#a3e635] transition-all mb-16 group"
        >
          <div className="p-3 bg-white/5 rounded-xl group-hover:bg-[#a3e635] group-hover:text-black transition-all">
            <ChevronLeft size={20} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em]">Back to Shop</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
            className="bg-white rounded-[3.5rem] p-16 aspect-square flex items-center justify-center relative group"
          >
            <div className="absolute top-10 right-10 bg-black text-[#a3e635] px-4 py-2 rounded-full font-black text-[10px] uppercase tracking-widest">
              Limited Edition
            </div>
            <img 
              src={product.image} 
              alt={product.title}
              className="max-h-full object-contain mix-blend-multiply transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-2"
            />
          </motion.div>

          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                   <span className="h-[2px] w-12 bg-[#a3e635]" />
                   <span className="text-[#a3e635] font-mono font-black text-xs uppercase tracking-[0.5em]">
                    {product.category}
                  </span>
                </div>
                <h1 className="text-6xl md:text-8xl font-black uppercase italic leading-[0.85] tracking-tighter">
                  {product.title}
                </h1>
              </div>

              <div className="text-7xl font-mono font-black text-[#a3e635] italic tracking-[ -0.05em]">
                ${product.price}
              </div>

              <p className="text-white/40 text-[11px] font-bold uppercase leading-relaxed tracking-[0.2em] max-w-md">
                Technical specification: Engineered for the night. This piece represents our 
                core philosophy of high-contrast aesthetics and functional dominance.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-10 border-t border-white/5">
                <div className="flex items-center gap-3 text-white/40">
                  <ShieldCheck size={18} className="text-[#a3e635]" />
                  <span className="text-[9px] font-black uppercase tracking-widest">Authentic</span>
                </div>
                <div className="flex items-center gap-3 text-white/40">
                  <Star size={18} className="text-[#a3e635]" />
                  <span className="text-[9px] font-black uppercase tracking-widest">Premium Drop</span>
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  addToCart(product);
                  toast.success(`ADDED TO DROP: ${product.title.substring(0, 15)}`);
                }}
                className="w-full bg-[#a3e635] text-black h-24 rounded-[2rem] mt-8 font-black uppercase tracking-[0.3em] text-xl flex items-center justify-center gap-4 shadow-[0_20px_60px_rgba(163,230,53,0.2)] hover:bg-white transition-all"
              >
                <ShoppingBag size={24} strokeWidth={3} />
                Add to Cart
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}