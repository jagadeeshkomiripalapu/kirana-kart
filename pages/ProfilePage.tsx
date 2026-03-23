
import React from 'react';
import { useAppContext } from '../AppContext';
import { User, Mail, Phone, ShoppingBag, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProfilePage: React.FC = () => {
  const { currentUser, logout, orders } = useAppContext();
  const navigate = useNavigate();

  if (!currentUser) return null;

  const myOrders = orders.filter(o => o.userId === currentUser.id);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center">
        <div className="w-24 h-24 bg-green-600 text-white rounded-full flex items-center justify-center text-4xl font-bold shadow-xl mb-4">
          {currentUser.name.charAt(0)}
        </div>
        <h2 className="text-2xl font-bold text-gray-800">{currentUser.name}</h2>
        <p className="text-gray-500">{currentUser.role} Account</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-50 flex items-center gap-4">
          <Mail className="text-gray-400" size={20} />
          <div>
            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Email Address</p>
            <p className="font-medium text-gray-800">{currentUser.email}</p>
          </div>
        </div>
        <div className="p-4 border-b border-gray-50 flex items-center gap-4">
          <Phone className="text-gray-400" size={20} />
          <div>
            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Phone Number</p>
            <p className="font-medium text-gray-800">{currentUser.phone}</p>
          </div>
        </div>
        <div className="p-4 flex items-center gap-4">
          <ShoppingBag className="text-gray-400" size={20} />
          <div>
            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Total Orders</p>
            <p className="font-medium text-gray-800">{myOrders.length} orders placed</p>
          </div>
        </div>
      </div>

      <button 
        onClick={handleLogout}
        className="w-full bg-red-50 text-red-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors"
      >
        <LogOut size={20} />
        Logout from Kirana Kart
      </button>
    </div>
  );
};

export default ProfilePage;
