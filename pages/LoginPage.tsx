
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../AppContext';
import { ADMIN_CREDENTIALS } from '../constants';
import { UserRole, User } from '../types';
import { loginUserBackend, registerUserBackend } from '../insforgeAuth';
import { Lock, Mail, User as UserIcon, Phone, AlertCircle, ShieldAlert, Truck, MapPin } from 'lucide-react';

const LoginPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loginMode, setLoginMode] = useState<'USER' | 'ADMIN' | 'PARTNER'>('USER');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [error, setError] = useState('');
  
  const { login, users, partners } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (loginMode === 'ADMIN') {
      if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        login({ id: 'admin-1', name: 'Admin Jagadeesh', email, phone: '9999999999', role: UserRole.ADMIN, signupDate: new Date().toLocaleDateString() });
        navigate('/admin');
        return;
      }
      setError('Invalid admin credentials');
      return;
    }

    if (loginMode === 'PARTNER') {
      const partner = partners.find(p => p.email === email && p.password === password);
      if (partner) {
        login({ id: partner.id, name: partner.name, email: partner.email, phone: partner.phone, role: UserRole.PARTNER, signupDate: new Date().toLocaleDateString() });
        navigate('/partner');
        return;
      }
      setError('Invalid partner credentials');
      return;
    }

    try {
      if (isLogin) {
        // USER login via InsForge backend
        const backendUser = await loginUserBackend(email, password);
        login(backendUser);
        navigate('/');
      } else {
        // USER registration via InsForge backend
        const backendUser = await registerUserBackend({
          name,
          email,
          phone,
          password,
          city,
          pincode
        });
        // Auto-login only when backend returned a concrete user id
        if (backendUser.id && backendUser.id !== 'pending') {
          login(backendUser);
          navigate('/');
        }
      }
    } catch (err: any) {
      console.error('[Login] backend auth failed', err);
      if (err?.message === 'SIGNUP_REQUIRE_VERIFICATION') {
        setError('Account created. Please check your email for a verification code, then sign in.');
        setIsLogin(true);
      } else {
        setError(err?.message || 'Authentication failed. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 px-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 w-full max-w-md mx-auto relative">
        {loginMode !== 'USER' && (
          <div className="absolute top-0 right-0 bg-gray-800 text-white px-3 py-1 text-[10px] font-bold uppercase rounded-bl-xl flex items-center gap-1">
            {loginMode === 'ADMIN' ? <ShieldAlert size={10} /> : <Truck size={10} />} {loginMode} Access
          </div>
        )}

        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-green-600 italic">KIRANA KART</h1>
          <p className="text-gray-400 mt-2">{loginMode !== 'USER' ? `${loginMode} Login` : (isLogin ? 'Welcome Back!' : 'Create Account')}</p>
        </div>

        {error && <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm flex items-center gap-2"><AlertCircle size={18} />{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {(isLogin === false && loginMode === 'USER') && (
            <>
              <div className="relative">
                <UserIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" required placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div className="relative">
                <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="tel" required placeholder="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="relative">
                  <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" required placeholder="City" value={city} onChange={e => setCity(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div className="relative">
                  <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" required placeholder="Pincode" value={pincode} onChange={e => setPincode(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" />
                </div>
              </div>
            </>
          )}
          <div className="relative">
            <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="email" required placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div className="relative">
            <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="password" required placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <button type="submit" className={`w-full py-4 rounded-xl font-bold shadow-lg text-white ${loginMode === 'USER' ? 'bg-green-600' : 'bg-gray-800'}`}>
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-8 text-center space-y-4">
          {loginMode === 'USER' && (
            <button onClick={() => setIsLogin(!isLogin)} className="text-green-600 font-bold text-sm">
              {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </button>
          )}
          
          <div className="pt-6 border-t border-gray-50 flex flex-wrap justify-center gap-4">
            <button onClick={() => { setLoginMode(loginMode === 'ADMIN' ? 'USER' : 'ADMIN'); setIsLogin(true); setError(''); }} className="text-[10px] text-gray-300 font-bold hover:text-gray-500 tracking-widest uppercase">
              {loginMode === 'ADMIN' ? '← Back' : 'Admin Login'}
            </button>
            <button onClick={() => { setLoginMode(loginMode === 'PARTNER' ? 'USER' : 'PARTNER'); setIsLogin(true); setError(''); }} className="text-[10px] text-gray-300 font-bold hover:text-gray-500 tracking-widest uppercase">
              {loginMode === 'PARTNER' ? '← Back' : 'Partner Login'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
