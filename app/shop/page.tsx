"use client";
import { useEffect, useState } from 'react';
import { useStore } from '../../store/useStore';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingBag, Plus, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function ShopPage() {
  const { products, setProducts, addToCart } = useStore();
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/category/men's clothing")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, [setProducts]);

  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="p-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-black uppercase italic tracking-tighter"
          >
            All <span className="text-primary">Items</span>
          </motion.h1>
          <p className="text-white/40 font-mono text-sm mt-2">SELECTED TECHNICAL APPAREL</p>
        </div>
        
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <Input 
            placeholder="SEARCH COLLECTIONS..." 
            className="bg-white/5 border-white/10 pl-10 focus:border-primary transition-all uppercase text-[10px] tracking-widest"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          Array(8).fill(0).map((_, i) => (
            <div key={i} className="h-[400px] w-full bg-white/5 animate-pulse rounded-2xl" />
          ))
        ) : filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="glass-card p-4 group relative flex flex-col"
            >
              <div className="bg-white rounded-xl h-64 mb-4 overflow-hidden p-8 flex items-center justify-center relative">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="max-h-full mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
                />
                
                <Button 
                  onClick={() => addToCart(item)}
                  className="absolute bottom-3 right-3 bg-primary hover:bg-primary/90 text-black rounded-full w-10 h-10 p-0 scale-0 group-hover:scale-100 transition-transform"
                >
                  <Plus className="w-5 h-5" />
                </Button>
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">
                    {item.category}
                  </span>
                  <span className="text-primary font-mono font-bold">${item.price}</span>
                </div>
                <h3 className="font-bold text-sm uppercase leading-tight group-hover:text-primary transition-colors line-clamp-2">
                  {item.title}
                </h3>
              </div>

              <Link href={`/shop/${item.id}`} className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">
                View Details
                <ShoppingBag className="w-3 h-3" />
              </Link>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-white/20 uppercase tracking-widest border border-dashed border-white/10 rounded-3xl">
            No items found matching your search
          </div>
        )}
      </div>
    </main>
  );
}