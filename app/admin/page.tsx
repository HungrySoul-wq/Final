"use client";
import { useState, useRef } from 'react';
import { useStore } from '@/store/useStore';
import { 
  Plus, Trash2, Edit2, Upload, X, 
  LayoutDashboard, Package, ClipboardList, 
  User, Phone, MapPin 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

export default function AdminPage() {
  const { products, deleteProduct, addProduct, updateProduct, orders } = useStore();
  const [activeTab, setActiveTab] = useState<'inventory' | 'orders'>('inventory');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [form, setForm] = useState({ 
    title: '', 
    price: '', 
    image: '', 
    category: "men's clothing" 
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setForm({ ...form, image: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.price || !form.image) return toast.error("FILL ALL FIELDS");

    const data = { 
      ...form, 
      price: parseFloat(form.price), 
      id: editingId || Date.now() 
    };

    if (editingId) {
      updateProduct(data);
      toast.success("PRODUCT UPDATED");
    } else {
      addProduct(data);
      toast.success("NEW DROP PUBLISHED");
    }
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setForm({ title: '', price: '', image: '', category: "men's clothing" });
  };

  const openEdit = (p: any) => {
    setEditingId(p.id);
    setForm({ 
      title: p.title, 
      price: p.price.toString(), 
      image: p.image, 
      category: p.category 
    });
    setIsModalOpen(true);
  };

  return (
    <div className="p-8 max-w-[1400px] mx-auto min-h-screen bg-[#050505] text-white pt-32">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <div className="flex items-center gap-2 text-[#a3e635] mb-2">
            <LayoutDashboard size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">System Control</span>
          </div>
          <h1 className="text-6xl font-black uppercase italic tracking-tighter">
            ADMIN <span className="text-white/20">PANEL</span>
          </h1>
        </div>
        
        <div className="flex gap-2 bg-white/5 p-2 rounded-3xl border border-white/5 backdrop-blur-md">
          <button 
            onClick={() => setActiveTab('inventory')}
            className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === 'inventory' ? 'bg-[#a3e635] text-black shadow-[0_0_30px_rgba(163,230,53,0.2)]' : 'hover:bg-white/5 text-white/40'
            }`}
          >
            Inventory ({products.length})
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === 'orders' ? 'bg-[#a3e635] text-black shadow-[0_0_30px_rgba(163,230,53,0.2)]' : 'hover:bg-white/5 text-white/40'
            }`}
          >
            Orders ({orders?.length || 0})
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'inventory' ? (
          <motion.div 
            key="inventory"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="flex justify-end mb-8">
              <button 
                onClick={() => setIsModalOpen(true)} 
                className="bg-[#a3e635] text-black h-16 px-10 rounded-2xl font-black uppercase text-xs flex items-center gap-3 hover:bg-white transition-all shadow-[0_0_40px_rgba(163,230,53,0.15)]"
              >
                <Plus size={20} strokeWidth={3} /> New Product
              </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden backdrop-blur-sm">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.02]">
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-white/40">Product</th>
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-white/40">Category</th>
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-white/40">Price</th>
                    <th className="px-10 py-6 text-right text-[10px] font-black uppercase tracking-widest text-white/40">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {products.map((item) => (
                    <tr key={item.id} className="hover:bg-white/[0.03] transition-all group">
                      <td className="px-10 py-6 flex items-center gap-6">
                        <div className="w-14 h-14 rounded-xl bg-white p-2 flex items-center justify-center shrink-0">
                          <img src={item.image} className="max-h-full object-contain mix-blend-multiply" alt="" />
                        </div>
                        <span className="font-bold text-[11px] uppercase truncate max-w-[200px] tracking-tight">{item.title}</span>
                      </td>
                      <td className="px-10 py-6">
                        <span className="text-[9px] font-black uppercase bg-white/5 px-3 py-1 rounded-full text-white/60">
                          {item.category.replace("'s clothing", "")}
                        </span>
                      </td>
                      <td className="px-10 py-6 font-mono font-black text-[#a3e635] text-xl">${item.price}</td>
                      <td className="px-10 py-6 text-right space-x-2">
                        <button 
                          onClick={() => openEdit(item)} 
                          className="p-4 bg-white/5 text-white/40 rounded-2xl hover:text-[#a3e635] hover:bg-[#a3e635]/10 transition-all"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={() => { deleteProduct(item.id); toast.error("PRODUCT DELETED"); }} 
                          className="p-4 bg-red-500/5 text-red-500/40 rounded-2xl hover:bg-red-500 hover:text-white transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {products.length === 0 && (
                <div className="py-40 text-center flex flex-col items-center opacity-20">
                  <Package size={48} className="mb-4" />
                  <p className="font-black uppercase italic tracking-widest">Database is empty</p>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="orders"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {!orders || orders.length === 0 ? (
              <div className="py-40 text-center flex flex-col items-center opacity-20 border-2 border-dashed border-white/5 rounded-[3rem]">
                <ClipboardList size={48} className="mb-4" />
                <p className="font-black uppercase italic tracking-widest">No orders processed yet</p>
              </div>
            ) : (
              <div className="grid gap-6">
                {orders.map((order) => (
                  <div key={order.id} className="bg-white/5 border border-white/10 rounded-[3rem] p-10 flex flex-col lg:flex-row gap-10 hover:border-[#a3e635]/30 transition-all group">
                    <div className="flex-1 space-y-8">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <span className="text-[#a3e635] font-mono font-black text-xs uppercase tracking-tighter">Order #{order.id}</span>
                          <p className="text-white/20 text-[9px] font-black uppercase">{order.date}</p>
                        </div>
                        <div className="px-4 py-2 bg-[#a3e635]/10 rounded-full border border-[#a3e635]/20">
                           <span className="text-[#a3e635] text-[9px] font-black uppercase tracking-widest text-white/60">Paid</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-white/20 uppercase font-black text-[9px] tracking-widest">
                            <User size={12}/> Customer
                          </div>
                          <p className="text-[11px] font-black uppercase">{order.customer.name}</p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-white/20 uppercase font-black text-[9px] tracking-widest">
                            <Phone size={12}/> Contact
                          </div>
                          <p className="text-[11px] font-black uppercase font-mono">{order.customer.phone}</p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-white/20 uppercase font-black text-[9px] tracking-widest">
                            <MapPin size={12}/> Address
                          </div>
                          <p className="text-[11px] font-black uppercase line-clamp-1">{order.customer.address}</p>
                        </div>
                      </div>
                    </div>

                    <div className="lg:w-72 border-t lg:border-t-0 lg:border-l border-white/5 pt-10 lg:pt-0 lg:pl-10 flex flex-col justify-center">
                      <span className="text-white/20 text-[9px] font-black uppercase mb-1 tracking-widest text-white/60">Transaction Value</span>
                      <span className="text-5xl font-black font-mono text-[#a3e635] italic tracking-tighter transition-all group-hover:scale-110 origin-left block">
                        ${order.total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-black/95 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-[#0a0a0a] border border-white/10 p-10 rounded-[4rem] w-full max-w-xl shadow-2xl"
            >
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-black uppercase italic tracking-tighter">
                  {editingId ? 'Edit' : 'New'} <span className="text-[#a3e635]">Drop</span>
                </h2>
                <button onClick={closeModal} className="text-white/20 hover:text-white transition-colors">
                  <X size={32} />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-6">
                <div 
                  onClick={() => fileInputRef.current?.click()} 
                  className="w-full h-56 bg-white/5 border-2 border-dashed border-white/10 rounded-[2.5rem] flex items-center justify-center cursor-pointer overflow-hidden group hover:border-[#a3e635] transition-all"
                >
                  {form.image ? (
                    <img src={form.image} className="h-full w-full object-contain p-6" alt="Preview" />
                  ) : (
                    <div className="flex flex-col items-center gap-3">
                      <Upload className="text-white/20 group-hover:text-[#a3e635] transition-colors" size={32} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Upload Artwork</span>
                    </div>
                  )}
                  <input type="file" ref={fileInputRef} hidden accept="image/*" onChange={handleFileChange} />
                </div>

                <div className="space-y-4">
                  <input 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 outline-none focus:border-[#a3e635] transition-all text-sm font-bold uppercase" 
                    placeholder="Product Title" 
                    value={form.title} 
                    onChange={e => setForm({...form, title: e.target.value})} 
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 outline-none focus:border-[#a3e635] transition-all text-sm font-mono font-black text-[#a3e635]" 
                      placeholder="Price" 
                      type="number" 
                      value={form.price} 
                      onChange={e => setForm({...form, price: e.target.value})} 
                    />
                    
                    <select 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 outline-none text-[10px] font-black uppercase appearance-none cursor-pointer focus:border-[#a3e635]" 
                      value={form.category} 
                      onChange={e => setForm({...form, category: e.target.value})}
                    >
                      <option value="men's clothing" className="bg-black text-white">Men's Apparel</option>
                      <option value="women's clothing" className="bg-black text-white">Women's Apparel</option>
                    </select>
                  </div>
                </div>

                <button className="w-full bg-[#a3e635] text-black py-7 rounded-[2.5rem] font-black uppercase tracking-[0.2em] shadow-[0_20px_50px_rgba(163,230,53,0.2)] hover:scale-[1.02] active:scale-95 transition-all">
                  {editingId ? 'Update Inventory' : 'Publish Entry'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}