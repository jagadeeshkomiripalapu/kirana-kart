import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppContext } from '../AppContext';
import { Product, Shop, Order, CategoryType, Partner } from '../types';
import { UNITS } from '../constants';
import { Download, Plus, Trash2, Save, UserPlus, Package, Settings, Store, Navigation, Phone, Tag, Weight, MapPin, Image as ImageIcon, ShieldCheck, ShoppingCart, MapPinned, CheckCircle, UserCheck } from 'lucide-react';
import HomePage from './HomePage';

const AdminDashboard: React.FC = () => {
  const [searchParams] = useSearchParams();
  const currentTab = searchParams.get('tab') || 'home';
  const { 
    products, updateProducts, 
    shops, updateShops, 
    orders, assignOrder, 
    partners, addPartner, removePartner
  } = useAppContext();

  const [editableProducts, setEditableProducts] = useState<Product[]>([]);
  const [editableShops, setEditableShops] = useState<Shop[]>([]);
  const [newPartner, setNewPartner] = useState({ name: '', phone: '', email: '', password: '' });

  useEffect(() => {
    setEditableProducts(products);
    setEditableShops(shops);
  }, [products, shops]);

  const handleSaveStore = () => {
    updateProducts(editableProducts);
    updateShops(editableShops);
    alert('Changes saved successfully!');
  };

  const handleDeleteShop = (shopId: string) => {
    if (window.confirm("Delete this shop? Associated products will lose their shop assignment.")) {
      setEditableShops(prev => prev.filter(s => s.id !== shopId));
    }
  };

  const handleAddShop = () => {
    const newShop: Shop = {
      id: `S-${Date.now()}`,
      name: 'New Shop',
      category: CategoryType.GROCERY,
      image: 'https://picsum.photos/seed/newshop/400/300',
      address: 'Shop Address'
    };
    setEditableShops([...editableShops, newShop]);
  };

  const handleDeleteProduct = (productId: string) => {
    if (window.confirm("Permanently remove this product?")) {
      setEditableProducts(prev => prev.filter(p => p.id !== productId));
    }
  };

  const handleAddProduct = (cat: CategoryType) => {
    const newP: Product = {
      id: `P-${Date.now()}`,
      name: `New ${cat} Item`,
      category: cat,
      image: 'https://picsum.photos/seed/newprod/200',
      brands: [{ id: `b-${Date.now()}`, name: 'Default Brand' }],
      availableUnits: ['1kg'],
      unitPrices: {}
    };
    setEditableProducts([...editableProducts, newP]);
  };

  const getNavigationUrl = (o: Order) => {
    if (o.lat && o.lng) return `https://www.google.com/maps/search/?api=1&query=${o.lat},${o.lng}`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${o.address}, ${o.city}, ${o.pincode}`)}`;
  };

  const getPickupPoints = (order: Order) => {
    const shopIds = Array.from(new Set(order.items.map(item => item.shopId).filter(Boolean)));
    return shopIds.map(id => shops.find(s => s.id === id)).filter(Boolean) as Shop[];
  };

  const downloadOrdersCSV = () => {
    const headers = ['Order ID', 'Customer', 'Phone', 'Address', 'Pickup Points', 'Items', 'Total', 'Delivery Fee', 'Status', 'Assigned Partner', 'Date'];
    const data = orders.map(o => {
      const itemsStr = o.items.map(i => `${i.name} (${i.selectedBrandName}, ${i.selectedUnit}) x${i.quantity}`).join(" | ");
      const pickups = getPickupPoints(o).map(s => `${s.name} (${s.address})`).join(" | ");
      const partner = partners.find(p => p.id === o.assignedPartnerId);
      const partnerName = partner ? partner.name : 'Unassigned';
      return [o.id, o.userName, o.userPhone, `"${o.address}, ${o.city}"`, `"${pickups}"`, `"${itemsStr}"`, o.total, o.deliveryFee, o.status, partnerName, o.date].join(",");
    });
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...data].join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", "kirana_kart_orders.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadPartnersCSV = () => {
    const headers = ['Name', 'Phone', 'Orders Completed'];
    const data = partners.map(p => {
      const completedCount = orders.filter(o => o.assignedPartnerId === p.id && o.status === 'Delivered').length;
      return [p.name, p.phone, completedCount].join(",");
    });
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...data].join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", "partners_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-gray-800 tracking-tighter">Admin Panel</h1>
          <p className="text-gray-400 font-bold uppercase text-[9px] tracking-[4px]">Store Operations Hub</p>
        </div>
        <button onClick={handleSaveStore} className="bg-green-600 text-white px-8 py-3 rounded-2xl font-black shadow-lg hover:bg-green-700 transition-all flex items-center gap-2">
           <Save size={18} /> SAVE ALL CHANGES
        </button>
      </div>

      {currentTab === 'customization' && (
        <div className="space-y-10 animate-in fade-in duration-500">
          
          {/* Shop Management */}
          <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-black flex items-center gap-2 text-gray-800 uppercase tracking-widest"><Store className="text-blue-500" /> Shop Directory</h3>
              <button onClick={handleAddShop} className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 hover:bg-blue-100">
                <Plus size={14} /> Add New Shop
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {editableShops.map((shop, sIdx) => (
                <div key={shop.id} className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3">
                  <div className="flex gap-3">
                    <div className="w-16 h-16 bg-white rounded-xl border overflow-hidden flex-shrink-0">
                      <img src={shop.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow space-y-2">
                      <input className="w-full font-black text-sm p-1 rounded border outline-none" placeholder="Shop Name" value={shop.name} onChange={e => {
                        const newS = [...editableShops];
                        newS[sIdx].name = e.target.value;
                        setEditableShops(newS);
                      }} />
                      <select className="w-full text-[10px] font-bold uppercase p-1 rounded border outline-none" value={shop.category} onChange={e => {
                        const newS = [...editableShops];
                        newS[sIdx].category = e.target.value as CategoryType;
                        setEditableShops(newS);
                      }}>
                        {Object.values(CategoryType).map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <button onClick={() => handleDeleteShop(shop.id)} className="text-red-400 p-2"><Trash2 size={18} /></button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 bg-white px-2 py-1.5 rounded-lg border">
                      <ImageIcon size={14} className="text-gray-400" />
                      <input className="text-[10px] w-full outline-none font-medium" placeholder="Shop Image URL" value={shop.image || ''} onChange={e => {
                        const newS = [...editableShops];
                        newS[sIdx].image = e.target.value;
                        setEditableShops(newS);
                      }} />
                    </div>
                    <div className="flex items-center gap-2 bg-white px-2 py-1.5 rounded-lg border">
                      <MapPin size={14} className="text-gray-400" />
                      <input className="text-[10px] w-full outline-none font-medium" placeholder="Shop Pickup Address" value={shop.address || ''} onChange={e => {
                        const newS = [...editableShops];
                        newS[sIdx].address = e.target.value;
                        setEditableShops(newS);
                      }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Product Management */}
          <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-black mb-8 flex items-center gap-2 text-gray-800 uppercase tracking-widest"><Package className="text-orange-500" /> Inventory Matrix</h3>
            {Object.values(CategoryType).map(category => (
              <div key={category} className="mb-12 last:mb-0">
                <div className="flex justify-between items-center mb-4 border-b pb-2">
                  <h4 className="font-black text-gray-400 uppercase text-[11px] tracking-widest">{category}</h4>
                  <button onClick={() => handleAddProduct(category)} className="bg-green-50 text-green-600 px-3 py-1 rounded-lg font-black text-[10px] uppercase flex items-center gap-1">
                    <Plus size={12} /> Add {category} Item
                  </button>
                </div>

                <div className="grid gap-6">
                  {editableProducts.filter(p => p.category === category).map((p, pIdxGlobal) => {
                    const realIdx = editableProducts.findIndex(item => item.id === p.id);
                    return (
                      <div key={p.id} className="bg-gray-50 p-6 rounded-3xl border border-gray-200 space-y-6">
                        <div className="flex gap-4">
                          <div className="w-20 h-20 bg-white rounded-2xl border overflow-hidden flex-shrink-0 flex items-center justify-center">
                            {p.image ? <img src={p.image} className="w-full h-full object-cover" /> : <Package size={32} className="text-gray-200" />}
                          </div>
                          <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <label className="text-[9px] font-black text-gray-400 uppercase">Product Name</label>
                              <input className="w-full p-2 rounded-xl border font-bold text-sm outline-none" value={p.name} onChange={e => {
                                const newP = [...editableProducts];
                                newP[realIdx].name = e.target.value;
                                setEditableProducts(newP);
                              }} />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-black text-gray-400 uppercase">Assigned Shop</label>
                              <select className="w-full p-2 rounded-xl border font-bold text-sm outline-none" value={p.shopId || ''} onChange={e => {
                                const newP = [...editableProducts];
                                newP[realIdx].shopId = e.target.value;
                                setEditableProducts(newP);
                              }}>
                                <option value="">No Shop Assigned</option>
                                {editableShops.map(s => <option key={s.id} value={s.id}>{s.name} ({s.category})</option>)}
                              </select>
                            </div>
                            <div className="space-y-1 sm:col-span-2">
                              <label className="text-[9px] font-black text-gray-400 uppercase">Image URL</label>
                              <div className="flex items-center gap-2 bg-white p-2 rounded-xl border">
                                <ImageIcon size={14} className="text-gray-300" />
                                <input className="w-full text-[10px] outline-none" value={p.image || ''} onChange={e => {
                                  const newP = [...editableProducts];
                                  newP[realIdx].image = e.target.value;
                                  setEditableProducts(newP);
                                }} />
                              </div>
                            </div>
                          </div>
                          <button onClick={() => handleDeleteProduct(p.id)} className="text-red-400 p-2 h-fit hover:bg-red-50 rounded-xl transition-colors"><Trash2 size={20} /></button>
                        </div>

                        {/* Brand Variants with Images */}
                        <div className="space-y-3">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b pb-1">Brand Variants & Specific Images</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {p.brands.map((brand, bIdx) => (
                              <div key={brand.id} className="bg-white p-3 rounded-2xl border border-gray-100 flex gap-3 items-center">
                                <div className="w-10 h-10 bg-gray-50 rounded-lg border overflow-hidden flex-shrink-0">
                                  {brand.image ? <img src={brand.image} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-300 font-bold">No Img</div>}
                                </div>
                                <div className="flex-grow space-y-1">
                                  <input className="w-full text-xs font-black outline-none border-b" value={brand.name} onChange={e => {
                                    const newP = [...editableProducts];
                                    newP[realIdx].brands[bIdx].name = e.target.value;
                                    setEditableProducts(newP);
                                  }} />
                                  <input className="w-full text-[9px] text-gray-400 outline-none" placeholder="Brand Image URL" value={brand.image || ''} onChange={e => {
                                    const newP = [...editableProducts];
                                    newP[realIdx].brands[bIdx].image = e.target.value;
                                    setEditableProducts(newP);
                                  }} />
                                </div>
                                <button onClick={() => {
                                  const newP = [...editableProducts];
                                  newP[realIdx].brands = newP[realIdx].brands.filter(b => b.id !== brand.id);
                                  setEditableProducts(newP);
                                }} className="text-red-300 p-1"><Trash2 size={14} /></button>
                              </div>
                            ))}
                            <button onClick={() => {
                              const newP = [...editableProducts];
                              newP[realIdx].brands.push({ id: `b-${Date.now()}`, name: 'New Brand' });
                              setEditableProducts(newP);
                            }} className="text-[10px] font-black text-blue-500 uppercase flex items-center justify-center border-2 border-dashed border-blue-100 rounded-2xl p-3 hover:bg-blue-50">
                              + Add New Brand Variant
                            </button>
                          </div>
                        </div>

                        {/* Pricing Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {UNITS.map(unit => {
                            const isAvailable = p.availableUnits.includes(unit);
                            return (
                              <div key={unit} className={`p-3 rounded-2xl border flex flex-col gap-1 transition-all ${isAvailable ? 'bg-white border-green-200 shadow-sm' : 'bg-gray-100 opacity-40'}`}>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-[9px] font-black text-gray-500 uppercase">{unit}</span>
                                  <input type="checkbox" className="accent-green-600" checked={isAvailable} onChange={() => {
                                    const newP = [...editableProducts];
                                    const units = newP[realIdx].availableUnits;
                                    newP[realIdx].availableUnits = units.includes(unit) ? units.filter(u => u !== unit) : [...units, unit];
                                    setEditableProducts(newP);
                                  }} />
                                </div>
                                {p.brands.map(brand => (
                                  <div key={brand.id} className="flex items-center bg-gray-50 rounded-lg px-2 py-1 mb-1 last:mb-0 border">
                                    <span className="text-[8px] font-black text-gray-400 uppercase w-12 truncate">{brand.name}</span>
                                    <span className="text-gray-400 font-bold mx-1">₹</span>
                                    <input 
                                      type="number" 
                                      disabled={!isAvailable}
                                      placeholder="0"
                                      className="w-full bg-transparent font-black text-[11px] outline-none"
                                      value={p.unitPrices?.[brand.id]?.[unit] || ''} 
                                      onChange={e => {
                                        const newP = [...editableProducts];
                                        if(!newP[realIdx].unitPrices) newP[realIdx].unitPrices = {};
                                        if(!newP[realIdx].unitPrices[brand.id]) newP[realIdx].unitPrices[brand.id] = {};
                                        newP[realIdx].unitPrices[brand.id][unit] = Number(e.target.value);
                                        setEditableProducts(newP);
                                      }} 
                                    />
                                  </div>
                                ))}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>
        </div>
      )}

      {currentTab === 'orders' && (
        <section className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in duration-500">
          <div className="p-6 border-b flex justify-between items-center bg-gray-50">
            <h2 className="text-xl font-black text-gray-800 flex items-center gap-2">
              <ShoppingCart className="text-green-600" /> Orders Management
            </h2>
            <button onClick={downloadOrdersCSV} className="bg-gray-800 text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg hover:bg-black transition-colors">
              <Download size={16} /> Download CSV Report
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-100 uppercase text-gray-400 font-black tracking-widest text-[9px]">
                <tr>
                  <th className="px-6 py-5">S.No</th>
                  <th className="px-6 py-5">ID & Customer</th>
                  <th className="px-6 py-5">Pickup Points</th>
                  <th className="px-6 py-5">Craft Details</th>
                  <th className="px-6 py-5">Delivery Location</th>
                  <th className="px-6 py-5">Total Bill</th>
                  <th className="px-6 py-5">Status</th>
                  <th className="px-6 py-5">Assigned Partner</th>
                  <th className="px-6 py-5">Change Partner</th>
                </tr>
              </thead>
              <tbody className="divide-y text-[11px]">
                {orders.map((o, idx) => {
                  const pickupShops = getPickupPoints(o);
                  const assignedPartner = partners.find(p => p.id === o.assignedPartnerId);
                  return (
                    <tr key={o.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-6 font-black text-gray-300">{idx + 1}</td>
                      <td className="px-6 py-6">
                        <div className="font-black text-gray-800 uppercase text-[10px] mb-0.5">{o.id}</div>
                        <div className="font-bold text-gray-600">{o.userName}</div>
                        <div className="text-green-600 font-black flex items-center gap-1 mt-1"><Phone size={10} /> {o.userPhone}</div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="flex flex-col gap-1.5">
                          {pickupShops.map((s, sIdx) => (
                            <div key={sIdx} className="bg-orange-50 p-2 rounded-lg border border-orange-100">
                              <div className="font-black text-orange-700 flex items-center gap-1 uppercase text-[9px]">
                                <MapPinned size={10}/> {s.name}
                              </div>
                              <div className="text-[8px] text-orange-400 font-bold truncate">{s.address}</div>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-6 max-w-[280px]">
                        <div className="flex flex-col gap-1.5">
                          {o.items.map((item, iIdx) => (
                            <div key={iIdx} className="bg-white p-1.5 rounded-lg border border-gray-100 flex justify-between shadow-sm">
                              <div className="font-bold text-gray-700">{item.name} <span className="text-gray-300 font-medium">({item.selectedBrandName})</span></div>
                              <div className="font-black text-green-600">{item.selectedUnit} x{item.quantity}</div>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="max-w-[180px] font-medium text-gray-500 mb-2">{o.address}, {o.city}</div>
                        <a href={getNavigationUrl(o)} target="_blank" className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg font-black flex items-center gap-1.5 w-fit hover:bg-blue-100 transition-colors">
                          <Navigation size={12}/> OPEN MAPS
                        </a>
                      </td>
                      <td className="px-6 py-6">
                        <div className="font-black text-lg text-gray-800 tracking-tighter">₹{o.total}</div>
                        <div className="text-[9px] text-gray-400 font-bold uppercase">Items: ₹{o.itemTotal} | Fee: ₹{o.deliveryFee}</div>
                      </td>
                      <td className="px-6 py-6">
                        <span className={`px-3 py-1.5 rounded-full font-black text-[9px] uppercase tracking-wider ${o.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                          {o.status}
                        </span>
                      </td>
                      <td className="px-6 py-6">
                        {assignedPartner ? (
                          <div className="flex flex-col gap-1">
                            <div className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-xl border border-blue-200 font-black flex items-center gap-2">
                              <UserCheck size={14} /> {assignedPartner.name}
                            </div>
                            <span className="text-[8px] text-blue-400 font-bold uppercase">{assignedPartner.phone}</span>
                          </div>
                        ) : (
                          <span className="text-gray-300 italic font-medium">Not Assigned</span>
                        )}
                      </td>
                      <td className="px-6 py-6">
                        <select 
                          className="w-full p-2 rounded-xl border-2 bg-white font-black outline-none text-[10px] focus:border-green-500 transition-all cursor-pointer shadow-sm hover:border-gray-300"
                          value={o.assignedPartnerId || ''}
                          onChange={(e) => assignOrder(o.id, e.target.value)}
                        >
                          <option value="">{assignedPartner ? 'Reassign...' : 'Select Partner...'}</option>
                          {partners.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                          {assignedPartner && <option value="">None (Unassign)</option>}
                        </select>
                      </td>
                    </tr>
                  );
                })}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan={9} className="py-20 text-center text-gray-300 font-bold uppercase tracking-widest italic">No orders available yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {currentTab === 'partners' && (
        <div className="space-y-6 animate-in fade-in duration-500">
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-black mb-8 flex items-center gap-2"><UserPlus className="text-green-600" /> Onboard Delivery Partner</h2>
            <form onSubmit={(e) => { e.preventDefault(); addPartner({ id: `p-${Date.now()}`, ...newPartner, assignedOrders: [] }); setNewPartner({ name: '', phone: '', email: '', password: '' }); }} className="grid grid-cols-1 sm:grid-cols-5 gap-4">
              <input required placeholder="Full Name" className="p-3.5 rounded-2xl border-2 border-gray-100 text-sm font-bold focus:border-green-500 outline-none" value={newPartner.name} onChange={e => setNewPartner({...newPartner, name: e.target.value})} />
              <input required placeholder="Phone" className="p-3.5 rounded-2xl border-2 border-gray-100 text-sm font-bold focus:border-green-500 outline-none" value={newPartner.phone} onChange={e => setNewPartner({...newPartner, phone: e.target.value})} />
              <input required placeholder="Email" className="p-3.5 rounded-2xl border-2 border-gray-100 text-sm font-bold focus:border-green-500 outline-none" value={newPartner.email} onChange={e => setNewPartner({...newPartner, email: e.target.value})} />
              <input required placeholder="Password" className="p-3.5 rounded-2xl border-2 border-gray-100 text-sm font-bold focus:border-green-500 outline-none" value={newPartner.password} onChange={e => setNewPartner({...newPartner, password: e.target.value})} />
              <button type="submit" className="bg-green-600 text-white rounded-2xl font-black py-3 text-xs uppercase shadow-xl hover:bg-green-700 transition-all hover:-translate-y-1">Create Account</button>
            </form>
          </section>

          <section className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-black text-gray-800">Operational Partners</h2>
              <button onClick={downloadPartnersCSV} className="text-[10px] font-black uppercase tracking-widest text-green-600 bg-green-50 px-5 py-2.5 rounded-xl flex items-center gap-2 hover:bg-green-100 transition-colors">
                <Download size={14}/> Export Partners CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-100 text-[10px] font-black uppercase text-gray-400">
                  <tr>
                    <th className="px-6 py-5">Partner Name</th>
                    <th className="px-6 py-5">Contact Details</th>
                    <th className="px-6 py-5">Account Credentials</th>
                    <th className="px-6 py-5 text-center">Efficiency (Completed)</th>
                    <th className="px-6 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-xs">
                  {partners.map(p => {
                    const completedCount = orders.filter(o => o.assignedPartnerId === p.id && o.status === 'Delivered').length;
                    return (
                      <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-5 font-black text-gray-800">{p.name}</td>
                        <td className="px-6 py-5">
                          <div className="font-bold flex items-center gap-1.5"><Phone size={12} className="text-green-500" /> {p.phone}</div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="text-gray-400 font-medium">{p.email}</div>
                          <div className="text-[10px] font-black uppercase text-gray-300">PASS: {p.password}</div>
                        </td>
                        <td className="px-6 py-5 text-center">
                          <div className="flex flex-col items-center gap-1">
                            <div className="bg-green-100 text-green-700 px-4 py-1.5 rounded-2xl border border-green-200 shadow-sm inline-flex items-center gap-1.5">
                              <CheckCircle size={14} className="text-green-500" />
                              <span className="text-lg font-black leading-none">{completedCount}</span>
                            </div>
                            <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Total Deliveries</span>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <button onClick={() => removePartner(p.id)} className="text-red-400 hover:text-red-600 transition-all p-3 rounded-2xl bg-red-50 hover:bg-red-100 shadow-sm">
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {partners.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-20 text-center text-gray-300 font-bold uppercase">No partners registered</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
      
      {currentTab === 'home' && (
        <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="bg-blue-50 text-blue-600 p-5 rounded-3xl border-2 border-dashed border-blue-200 text-[10px] font-black uppercase tracking-[2px] flex items-center gap-3">
            <ShieldCheck size={20}/> Application Live Preview Mode
          </div>
          <HomePage />
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;