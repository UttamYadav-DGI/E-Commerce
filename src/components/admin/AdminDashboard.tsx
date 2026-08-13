import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Product, CategoryId, OrderStatus } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { categories } from '../../data/mockCategories';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar 
} from 'recharts';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  Package, 
  Plus, 
  Search, 
  Edit3, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  X,
  LayoutDashboard
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const revenueChartData = [
  { day: 'Mon', revenue: 4200, orders: 18 },
  { day: 'Tue', revenue: 6800, orders: 24 },
  { day: 'Wed', revenue: 5400, orders: 21 },
  { day: 'Thu', revenue: 9100, orders: 38 },
  { day: 'Fri', revenue: 11200, orders: 45 },
  { day: 'Sat', revenue: 14500, orders: 62 },
  { day: 'Sun', revenue: 12800, orders: 54 },
];

export const AdminDashboard: React.FC = () => {
  const { products, orders, addProduct, updateProductStock, updateOrderStatus } = useStore();

  const [activeTab, setActiveTab] = useState<'analytics' | 'inventory' | 'orders'>('analytics');
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [productSearch, setProductSearch] = useState('');

  // Add Product Form State
  const [newProd, setNewProd] = useState<Partial<Product>>({
    name: '',
    brand: 'FreshMart Organic',
    category: 'fruits-veg',
    price: 99,
    originalPrice: 120,
    discountPercentage: 17,
    unit: '500g',
    stockCount: 50,
    inStock: true,
    isOrganic: true,
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80',
    description: 'Fresh organic produce direct from local farms.'
  });

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProd.name || !newProd.price) return;

    const created: Product = {
      id: `prod-${Date.now()}`,
      name: newProd.name!,
      brand: newProd.brand || 'FreshMart Organic',
      category: (newProd.category as CategoryId) || 'fruits-veg',
      price: Number(newProd.price),
      originalPrice: Number(newProd.originalPrice || newProd.price),
      discountPercentage: Number(newProd.discountPercentage || 0),
      rating: 4.9,
      reviewCount: 1,
      inStock: true,
      stockCount: Number(newProd.stockCount || 50),
      unit: newProd.unit || '500g',
      isOrganic: newProd.isOrganic,
      image: newProd.image || 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80',
      description: newProd.description || 'Fresh quality item.'
    };

    addProduct(created);
    setShowAddProductModal(false);
  };

  const filteredInventory = products.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.brand.toLowerCase().includes(productSearch.toLowerCase())
  );

  return (
    <div className="py-8 bg-surface-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Admin Header */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xl border border-emerald-500/30">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">Store Management Portal</h1>
              <p className="text-xs text-slate-400">Manage store inventory, revenue analytics & order fulfillment.</p>
            </div>
          </div>

          <button
            onClick={() => setShowAddProductModal(true)}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-2xl text-xs font-extrabold shadow-md flex items-center gap-2 transition-transform active:scale-95"
          >
            <Plus className="w-4 h-4" /> Add New Product
          </button>
        </div>

        {/* Top KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Weekly Revenue</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">₹64,000</span>
              <span className="text-[10px] text-emerald-600 font-bold">↑ +18.4% vs last week</span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Orders</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">{orders.length + 261}</span>
              <span className="text-[10px] text-emerald-600 font-bold">98% Fulfilled on time</span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <ShoppingBag className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Active Customers</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">1,420</span>
              <span className="text-[10px] text-emerald-600 font-bold">450 Gold Members</span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Active Inventory</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">{products.length} SKUs</span>
              <span className="text-[10px] text-amber-600 font-bold">3 Low stock alerts</span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Package className="w-6 h-6" />
            </div>
          </div>

        </div>

        {/* Tab Selector Header */}
        <div className="flex items-center gap-2 mb-6 bg-white p-1.5 rounded-2xl border border-slate-200/80 max-w-md shadow-xs">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'analytics' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Sales Analytics
          </button>
          <button
            onClick={() => setActiveTab('inventory')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'inventory' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Inventory ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'orders' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Orders ({orders.length})
          </button>
        </div>

        {/* ANALYTICS TAB */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">Revenue & Sales Trends</h3>
                  <span className="text-xs text-slate-400">Daily breakdown of total revenue in ₹</span>
                </div>
              </div>

              <div className="h-72 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueChartData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#16a34a" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#16a34a" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* INVENTORY TAB */}
        {activeTab === 'inventory' && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Filter products..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-medium focus:outline-none"
                />
              </div>
              <span className="text-xs font-bold text-slate-500">Showing {filteredInventory.length} SKUs</span>
            </div>

            {/* Inventory Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-400 uppercase font-bold text-[10px] border-b">
                  <tr>
                    <th className="p-3">Product</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Stock Level</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {filteredInventory.map(product => (
                    <tr key={product.id} className="hover:bg-slate-50/60">
                      <td className="p-3 flex items-center gap-3">
                        <img src={product.image} alt="" className="w-10 h-10 rounded-xl object-cover border" />
                        <div>
                          <span className="font-bold text-slate-900 block">{product.name}</span>
                          <span className="text-[10px] text-slate-400">{product.brand} • {product.unit}</span>
                        </div>
                      </td>
                      <td className="p-3 font-semibold text-emerald-700">{product.category}</td>
                      <td className="p-3 font-bold text-slate-900">{formatCurrency(product.price)}</td>
                      <td className="p-3">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          product.stockCount > 15 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {product.stockCount} units
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => updateProductStock(product.id, product.stockCount + 10)}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-xl text-[11px] font-bold"
                        >
                          + Add 10 Stock
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-base font-extrabold text-slate-900">Manage Customer Fulfillment</h3>
            
            <div className="space-y-3">
              {orders.map(ord => (
                <div key={ord.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
                  <div>
                    <span className="font-bold text-slate-900 text-sm block">Order #{ord.id}</span>
                    <span className="text-slate-500">{ord.deliveryAddress.fullName} • {ord.deliveryAddress.phone}</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{ord.items.length} items • {formatCurrency(ord.total)}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="text-xs font-bold text-slate-600">Update Status:</label>
                    <select
                      value={ord.status}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                      className="bg-white border text-xs font-bold rounded-xl px-3 py-1.5 focus:outline-none focus:border-emerald-500"
                    >
                      <option value="placed">Placed 🟡</option>
                      <option value="packed">Packed at Store 📦</option>
                      <option value="out_for_delivery">Out for Delivery 🛵</option>
                      <option value="delivered">Delivered 🟢</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Add Product Modal */}
      <AnimatePresence>
        {showAddProductModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 border shadow-2xl w-full max-w-md relative"
            >
              <button onClick={() => setShowAddProductModal(false)} className="absolute top-4 right-4 text-slate-400">
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-base font-bold text-slate-900 mb-4">Add New Item to Store</h3>

              <form onSubmit={handleCreateProduct} className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Product Name</label>
                  <input
                    type="text"
                    required
                    value={newProd.name}
                    onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                    placeholder="e.g. Organic Alphonso Mangoes"
                    className="w-full bg-slate-50 border rounded-xl p-2.5"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Category</label>
                    <select
                      value={newProd.category}
                      onChange={(e) => setNewProd({ ...newProd, category: e.target.value as CategoryId })}
                      className="w-full bg-slate-50 border rounded-xl p-2.5 font-medium"
                    >
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Price (₹)</label>
                    <input
                      type="number"
                      required
                      value={newProd.price}
                      onChange={(e) => setNewProd({ ...newProd, price: Number(e.target.value) })}
                      className="w-full bg-slate-50 border rounded-xl p-2.5"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Image URL</label>
                  <input
                    type="text"
                    value={newProd.image}
                    onChange={(e) => setNewProd({ ...newProd, image: e.target.value })}
                    className="w-full bg-slate-50 border rounded-xl p-2.5"
                  />
                </div>

                <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl mt-2 shadow-md">
                  Create SKU & Add to Store
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
