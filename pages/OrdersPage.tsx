
import React from 'react';
import { useAppContext } from '../AppContext';
import { Package, Truck, CheckCircle, Clock, MapPin, Phone } from 'lucide-react';

const OrdersPage: React.FC = () => {
  const { orders, currentUser, partners } = useAppContext();
  const userOrders = orders.filter(o => o.userId === currentUser?.id);

  if (userOrders.length === 0) return <div className="py-20 text-center text-gray-400"><Package size={60} className="mx-auto mb-2 opacity-20" />No orders yet.</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Your Orders</h2>
      <div className="space-y-4">
        {userOrders.map(order => {
          const partner = order.assignedPartnerId ? partners.find(p => p.id === order.assignedPartnerId) : null;
          return (
            <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 bg-gray-50 flex justify-between items-center border-b border-gray-100">
                <div><span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">ID: {order.id}</span></div>
                <div className={`flex items-center gap-1 text-xs font-bold ${order.status === 'Delivered' ? 'text-green-600' : 'text-orange-500'}`}>
                  {order.status === 'Delivered' ? <CheckCircle size={14} /> : <Clock size={14} />} {order.status}
                </div>
              </div>
              <div className="p-4 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {order.items.map(i => <span key={i.id} className="text-[10px] bg-gray-100 px-2 py-1 rounded-md font-medium">{i.name} x{i.quantity}</span>)}
                </div>
                
                {partner && (
                  <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-white p-2 rounded-full text-blue-600"><Truck size={18} /></div>
                      <div>
                        <p className="text-[10px] text-blue-400 font-bold uppercase">Assigned Delivery Partner</p>
                        <p className="text-sm font-bold text-blue-800">{partner.name}</p>
                      </div>
                    </div>
                    <a href={`tel:${partner.phone}`} className="bg-blue-600 text-white p-2 rounded-full shadow-md"><Phone size={14} /></a>
                  </div>
                )}

                <div className="flex justify-between items-end border-t border-gray-50 pt-3">
                  <div className="text-[10px] text-gray-400 space-y-1">
                    <p className="flex items-center gap-1"><MapPin size={10} /> {order.address}</p>
                    <p>{order.date} | {order.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400">Total Paid (incl. ₹{order.deliveryFee} fee)</p>
                    <p className="text-xl font-black text-green-600">₹{order.total}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrdersPage;
