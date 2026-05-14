"use client";
import { useEffect, useState } from 'react';
import { useStore } from '@/store/useStore';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowRight, Search, LayoutGrid } from 'lucide-react';
import { toast } from 'sonner';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1 
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.5, ease: [0.215, 0.61, 0.355, 1] } 
  },
  exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }
};

export default function HomePage() {
  const { products, setProducts, addToCart } = useStore();
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (products.length > 0) {
        setLoading(false);
        return;
      }
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        const clothing = data.filter((item: any) => 
          item.category === "men's clothing" || item.category === "women's clothing"
        );
        setProducts(clothing);
      } catch (error) {
        console.error("Ошибка загрузки:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [setProducts, products.length]);

  const filteredItems = products.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-[#a3e635] font-black uppercase italic tracking-widest text-2xl">Loading...</div>;

  return (
    <main className="p-8 max-w-[1400px] mx-auto min-h-screen bg-[#0a0a0a] text-white pt-32 relative">
      
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.07, 0.03] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] bg-[#a3e635] blur-[120px] rounded-full" 
        />
      </div>

      <div className="mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#a3e635] mb-4 block underline decoration-wavy">
            Active Inventory: {products.length} units
          </span>
          <h1 className="text-7xl md:text-9xl font-black uppercase italic leading-[0.75] tracking-tighter">
            LIME <br /> <span className="text-[#a3e635]">NIGHT</span>
          </h1>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <button 
            onClick={() => setIsCompact(!isCompact)}
            className={`p-5 rounded-2xl border transition-all duration-500 ${isCompact ? 'bg-[#a3e635] text-black border-[#a3e635]' : 'bg-white/5 border-white/10 text-white hover:border-[#a3e635]'}`}
          >
            <LayoutGrid className="w-6 h-6" />
          </button>

          <div className="relative w-64 group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-[#a3e635] transition-colors" />
            <input 
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-[10px] font-bold uppercase outline-none focus:border-[#a3e635]/50 transition-all"
            />
          </div>
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={`grid gap-8 transition-all duration-700 ${isCompact ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`}
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div 
              layout 
              variants={itemVariants} 
              whileHover={{ y: -10 }} 
              key={item.id} 
              className={`group bg-white/5 border border-white/10 rounded-[2.5rem] p-5 hover:bg-white/[0.07] hover:border-[#a3e635]/30 transition-all relative ${isCompact ? 'flex gap-8 items-center h-64' : 'flex flex-col'}`}
            >
              <Link href={`/shop/${item.id}`} className="absolute inset-0 z-10" />
              
              <div className={`${isCompact ? 'w-1/3 h-full mb-0' : 'w-full h-80 mb-6'} bg-white rounded-[2rem] p-8 flex items-center justify-center relative overflow-hidden shadow-2xl`}>
                <motion.img 
                  whileHover={{ scale: 1.15, rotate: 2 }} 
                  src={item.image} 
                  className="max-h-full object-contain mix-blend-multiply transition-transform duration-700" 
                  alt={item.title} 
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="bg-black text-[#a3e635] p-4 rounded-full">
                      <ArrowRight size={24} />
                   </div>
                </div>
              </div>
              
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-[10px] uppercase text-white/60 mb-2 italic line-clamp-1">{item.category}</h3>
                  <h2 className="font-black text-sm uppercase tracking-tight leading-tight line-clamp-2">{item.title}</h2>
                </div>
                
                <div className="flex justify-between items-center border-t border-white/5 pt-6 mt-4">
                  <div className="flex flex-col">
                    <p className="text-[#a3e635] font-mono text-2xl font-black italic tracking-tighter">${item.price}</p>
                    <span className="text-[8px] font-black uppercase text-white/20 group-hover:text-[#a3e635] transition-colors tracking-widest">View details</span>
                  </div>
                  
                  <motion.button 
                    whileTap={{ scale: 0.9 }} 
                    onClick={(e) => { 
                      e.preventDefault(); 
                      addToCart(item); 
                      toast.success(`ADDED: ${item.title.substring(0,10)}...`); 
                    }}
                    className="relative z-20 bg-[#a3e635] text-black p-4 rounded-2xl hover:bg-white hover:scale-110 transition-all shadow-lg"
                  >
                    <Plus size={20} strokeWidth={3} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredItems.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="text-center py-40 border-2 border-dashed border-white/5 rounded-[4rem]"
        >
          <p className="text-white/20 font-black uppercase italic tracking-[0.5em]">No items found in collection</p>
        </motion.div>
      )}
    </main>
  );
}