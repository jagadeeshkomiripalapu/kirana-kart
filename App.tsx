import React from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, Link, useNavigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './AppContext';
import { UserRole } from './types';
import { 
  Home as HomeIcon, 
  ShoppingBag, 
  ClipboardList, 
  ChevronLeft,
  Settings,
  Truck,
  ShieldCheck,
  History,
  CheckCircle
} from 'lucide-react';

// Pages
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ShopItemsPage from './pages/ShopItemsPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CraftPage from './pages/CraftPage';
import OrdersPage from './pages/OrdersPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import PartnerDashboard from './pages/PartnerDashboard';

const Notification: React.FC = () => {
  const { notification } = useAppContext();
  if (!notification) return null;
  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-gray-900 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-2 animate-in fade-in zoom-in duration-300">
      <CheckCircle size={18} className="text-green-400" />
      <span className="text-sm font-bold">{notification}</span>
    </div>
  );
};

const Header: React.FC = () => {
  const { currentUser } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const isAdmin = currentUser?.role === UserRole.ADMIN;
  const isPartner = currentUser?.role === UserRole.PARTNER;

  return (
    <header className="bg-green-600 text-white shadow-md sticky top-0 z-50 px-4 py-3 flex justify-between items-center">
      <div className="flex items-center gap-2">
        {location.pathname !== '/' && location.pathname !== '/admin' && location.pathname !== '/partner' && (
          <button onClick={() => navigate(-1)} className="p-1 hover:bg-green-700 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
        )}
        <Link to={isAdmin ? "/admin" : (isPartner ? "/partner" : "/")} className="text-xl font-bold tracking-tight">Kirana Kart</Link>
      </div>
      
      <div className="flex items-center gap-3">
        {currentUser ? (
          <Link to="/profile" className="flex items-center gap-2 hover:bg-green-700 p-1 rounded transition-colors">
            <div className="w-8 h-8 bg-white text-green-600 rounded-full flex items-center justify-center font-bold">
              {currentUser.name.charAt(0)}
            </div>
            <span className="hidden sm:inline font-medium text-sm">{currentUser.name}</span>
          </Link>
        ) : (
          <Link to="/login" className="bg-white text-green-600 px-4 py-1 rounded-full text-sm font-semibold hover:bg-gray-100">
            Login
          </Link>
        )}
      </div>
    </header>
  );
};

const Footer: React.FC = () => {
  const { currentUser, cart } = useAppContext();
  const location = useLocation();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  
  if (currentUser?.role === UserRole.ADMIN) {
    return (
      <footer className="bg-white border-t border-gray-200 fixed bottom-0 w-full flex justify-around py-3 z-50 shadow-lg">
        <Link to="/admin" className={`flex flex-col items-center gap-1 ${location.pathname === '/admin' && !location.search ? 'text-green-600' : 'text-gray-500'}`}>
          <HomeIcon size={22} />
          <span className="text-[10px] font-medium uppercase">Home</span>
        </Link>
        <Link to="/admin?tab=customization" className={`flex flex-col items-center gap-1 ${location.search.includes('tab=customization') ? 'text-green-600' : 'text-gray-500'}`}>
          <Settings size={22} />
          <span className="text-[10px] font-medium uppercase">Custom</span>
        </Link>
        <Link to="/admin?tab=orders" className={`flex flex-col items-center gap-1 ${location.search.includes('tab=orders') ? 'text-green-600' : 'text-gray-500'}`}>
          <ClipboardList size={22} />
          <span className="text-[10px] font-medium uppercase">Orders</span>
        </Link>
        <Link to="/admin?tab=partners" className={`flex flex-col items-center gap-1 ${location.search.includes('tab=partners') ? 'text-green-600' : 'text-gray-500'}`}>
          <Truck size={22} />
          <span className="text-[10px] font-medium uppercase">Partners</span>
        </Link>
      </footer>
    );
  }

  if (currentUser?.role === UserRole.PARTNER) {
    return (
      <footer className="bg-white border-t border-gray-200 fixed bottom-0 w-full flex justify-around py-3 z-50 shadow-lg">
        <Link to="/partner" className={`flex flex-col items-center gap-1 ${location.pathname === '/partner' && !location.search ? 'text-green-600' : 'text-gray-500'}`}>
          <Truck size={22} />
          <span className="text-[10px] font-medium uppercase">Assigned</span>
        </Link>
        <Link to="/partner?tab=history" className={`flex flex-col items-center gap-1 ${location.search.includes('tab=history') ? 'text-green-600' : 'text-gray-500'}`}>
          <History size={22} />
          <span className="text-[10px] font-medium uppercase">History</span>
        </Link>
      </footer>
    );
  }

  return (
    <footer className="bg-white border-t border-gray-200 fixed bottom-0 w-full flex flex-col items-center z-50 shadow-lg">
      <div className="flex justify-around py-3 w-full">
        <Link to="/" className={`flex flex-col items-center gap-1 ${location.pathname === '/' ? 'text-green-600' : 'text-gray-500'}`}>
          <HomeIcon size={22} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Home</span>
        </Link>
        <Link to="/craft" className={`relative flex flex-col items-center gap-1 ${location.pathname === '/craft' ? 'text-green-600' : 'text-gray-500'}`}>
          <ShoppingBag size={22} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
              {cartCount}
            </span>
          )}
          <span className="text-[10px] font-medium uppercase tracking-wider">Craft</span>
        </Link>
        <Link to="/orders" className={`flex flex-col items-center gap-1 ${location.pathname === '/orders' ? 'text-green-600' : 'text-gray-500'}`}>
          <ClipboardList size={22} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Orders</span>
        </Link>
      </div>
      {!currentUser && (
        <div className="pb-1">
          <Link to="/login" className="text-[8px] text-gray-300 hover:text-gray-400 uppercase tracking-[2px] flex items-center gap-1">
            <ShieldCheck size={8} /> Internal Portal
          </Link>
        </div>
      )}
    </footer>
  );
};

const PrivateRoute: React.FC<{ children: React.ReactNode, role?: UserRole | UserRole[] }> = ({ children, role }) => {
  const { currentUser } = useAppContext();
  if (!currentUser) return <Navigate to="/login" />;
  if (role) {
    const roles = Array.isArray(role) ? role : [role];
    if (!roles.includes(currentUser.role)) return <Navigate to="/" />;
  }
  return <>{children}</>;
};

const MainContent: React.FC = () => {
  const { currentUser } = useAppContext();
  const location = useLocation();
  const showHeaderFooter = !['/login'].includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen pb-20">
      {showHeaderFooter && <Header />}
      <Notification />
      <main className="flex-grow container mx-auto px-4 py-6 max-w-2xl">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:type" element={<CategoryPage />} />
          <Route path="/shop/:shopId" element={<ShopItemsPage />} />
          <Route path="/product/:productId" element={<ProductDetailsPage />} />
          <Route path="/craft" element={<PrivateRoute><CraftPage /></PrivateRoute>} />
          <Route path="/orders" element={<PrivateRoute><OrdersPage /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<PrivateRoute role={UserRole.ADMIN}><AdminDashboard /></PrivateRoute>} />
          <Route path="/partner" element={<PrivateRoute role={UserRole.PARTNER}><PartnerDashboard /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      {showHeaderFooter && <Footer />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <MainContent />
      </HashRouter>
    </AppProvider>
  );
};

export default App;