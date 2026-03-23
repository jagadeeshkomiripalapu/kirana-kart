import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppContext } from '../AppContext';
import { DeliveryStatus, Order, Shop } from '../types';
import { Truck, CheckCircle, Navigation, MapPin, Download, History, Package, Phone, ExternalLink, MapPinned } from 'lucide-react';

const PartnerDashboard: React.FC = () => {
  const [searchParams] = useSearchParams();
  const currentTab = searchParams.get('tab') || 'assigned';
  const { orders, currentUser, updateOrderStatus, shops } = useAppContext();

  const myOrders = orders.filter(o => o.assignedPartnerId === currentUser?.id);
  const activeOrders = myOrders.filter(o => o.status !== 'Delivered');
  const deliveredOrders = myOrders.filter(o => o.status === 'Delivered');

  const getNextStatus = (current: DeliveryStatus): DeliveryStatus | null => {
    switch (current) {
      case 'Assigned': return 'Picked Up';
      case 'Picked Up': return 'Reached Destination';
      case 'Reached Destination': return 'Delivered';
      default: return null;
    }
  };

  const handleDownloadHistory = () => {
    const headers = ['Order ID', 'Customer', 'Phone', 'Address', 'Total', 'Date'];
    const rows = deliveredOrders.map(o => [o.id, o.userName, o.userPhone, `${o.address}, ${o.city}, ${o.pincode}`, `₹${o.total}`, o.date]);
    const csv = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'Delivery_History.csv'; a.click();
  };

  const getPickupPoints = (order: Order) => {
    const shopIds = Array.from(new Set(order.items.map(item => item.shopId).filter(Boolean)));
    return shopIds.map(id => shops.find(s => s.id === id)).filter(Boolean) as Shop[];
  };

  const getNavigationUrl = (o: Order) => {
    if (o.lat && o.lng) {
      return `https://www.google.com/maps/dir/?api=1&destination=${o.lat},${o.lng}`;
    }
    const query = `${o.address}, ${o.city}, ${o.pincode}`;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
  };

  const getShopNavigationUrl = (s: Shop) => {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.address || s.name)}`;
  };

  const StatusSlider = ({ orderId, status }: { orderId: string, status: DeliveryStatus }) => {
    const next = getNextStatus(status);
    if (!next) return <span className="text-green-600 font-black uppercase text-[10px] tracking-widest">Completed</span>;

    return (
      <div className="relative w-full bg-gray-100 h-14 rounded-2xl flex items-center px-2 group cursor-pointer overflow-hidden shadow-inner border border-gray-200 transition-all active:scale-[0.98]"
           onClick={() => updateOrderStatus(orderId, next)}>
        <div className="absolute inset-0 bg-green-500 opacity-0 group-active:opacity-10 transition-opacity"></div>
        <div className="bg-white h-10 w-10 rounded-xl shadow-lg flex items-center justify-center text-green-600 group-hover:translate-x-full transition-transform duration-300">
           {status === 'Assigned' ? <Package size={18} /> : (status === 'Picked Up' ? <Navigation size={18} /> : <CheckCircle size={18} />)}
        </div>
        <div className="flex-grow text-center text-xs font-black text-gray-500 uppercase tracking-tighter select-none">
          Click to mark {next}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <h1 className="text-2xl font-black text-gray-800">Partner Dashboard</h1>
        <p className="text-gray-400 text-sm font-bold">Welcome back, {currentUser?.name}</p>
      </div>

      {currentTab === 'assigned' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2"><Truck className="text-green-600" /> Active Tasks ({activeOrders.length})</h2>
          {activeOrders.length === 0 ? (
            <div className="bg-white p-20 rounded-3xl text-center text-gray-300 border border-dashed font-medium">No tasks assigned at the moment.</div>
          ) : (
            activeOrders.map(order => {
              const pickups = getPickupPoints(order);
              return (
                <div key={order.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h3 className="font-black text-lg leading-tight text-gray-800">{order.userName}</h3>
                      <div className="flex items-center gap-2 text-green-600 font-black text-sm">
                        <Phone size={14} />
                        <a href={`tel:${order.userPhone}`}>{order.userPhone}</a>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-black uppercase text-blue-500 bg-blue-50 px-2 py-1 rounded-lg border border-blue-100">{order.status}</span>
                      <p className="text-sm font-black mt-1 text-green-600">₹{order.total}</p>
                    </div>
                  </div>

                  {/* Pickup Points Section */}
                  <div className="space-y-3">
                    <p className="text-[10px] font-black uppercase text-orange-400 tracking-widest flex items-center gap-1">
                      <MapPinned size={12} /> Pickup Locations
                    </p>
                    <div className="grid gap-2">
                      {pickups.map((s, sIdx) => (
                        <div key={sIdx} className="bg-orange-50/50 p-3 rounded-xl border border-orange-100 flex justify-between items-center">
                          <div>
                            <p className="font-black text-sm text-orange-700 leading-none">{s.name}</p>
                            <p className="text-[10px] font-bold text-orange-400 mt-1">{s.address}</p>
                          </div>
                          <a 
                            href={getShopNavigationUrl(s)} 
                            target="_blank" 
                            className="bg-orange-500 text-white p-2 rounded-lg shadow-sm active:scale-95 transition-all"
                          >
                            <Navigation size={14} />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Location Section */}
                  <div className="space-y-3">
                    <p className="text-[10px] font-black uppercase text-red-400 tracking-widest flex items-center gap-1">
                      <MapPin size={12} /> Delivery Destination
                    </p>
                    <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                      <p className="font-bold text-gray-700 text-sm">{order.address}</p>
                      <p className="font-black text-[10px] uppercase text-gray-400">{order.city}, {order.pincode}</p>
                      <a 
                        href={getNavigationUrl(order)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs font-black text-blue-600 bg-blue-50 w-full justify-center py-3 rounded-xl mt-3 border border-blue-100 shadow-sm active:bg-blue-100 transition-colors"
                      >
                        <Navigation size={14} /> NAVIGATE TO CUSTOMER <ExternalLink size={10} />
                      </a>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50/50 p-3 rounded-xl border border-dashed flex flex-wrap gap-2">
                    {order.items.map(i => <span key={i.id} className="text-[10px] bg-white px-2 py-1 rounded-md border font-bold text-gray-600">{i.name} x{i.quantity}</span>)}
                  </div>

                  <StatusSlider orderId={order.id} status={order.status} />
                </div>
              );
            })
          )}
        </div>
      )}

      {currentTab === 'history' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
             <h2 className="text-lg font-bold flex items-center gap-2"><History className="text-gray-600" /> Finished Deliveries</h2>
             {deliveredOrders.length > 0 && <button onClick={handleDownloadHistory} className="text-[10px] font-black uppercase tracking-widest text-green-600 flex items-center gap-1 bg-green-50 px-3 py-1.5 rounded-lg"><Download size={12} /> Excel</button>}
          </div>
          <div className="space-y-3">
             {deliveredOrders.length === 0 ? (
               <div className="text-center py-20 text-gray-300 font-medium">History is currently empty.</div>
             ) : (
               deliveredOrders.map(o => (
                 <div key={o.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                   <div>
                     <p className="font-black text-sm text-gray-800">{o.userName}</p>
                     <p className="text-[10px] text-gray-400 font-bold uppercase">{o.date} | ID: {o.id}</p>
                   </div>
                   <div className="text-right">
                     <p className="font-black text-green-600">₹{o.total}</p>
                     <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Delivered</span>
                   </div>
                 </div>
               ))
             )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PartnerDashboard;