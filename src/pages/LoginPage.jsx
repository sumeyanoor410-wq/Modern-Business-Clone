import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Hardcoded Admin Credentials for template
    const ADMIN_EMAIL = 'admin@company.com';
    const ADMIN_PASSWORD = 'admin';

    setTimeout(() => {
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        localStorage.setItem('isAdminAuth', 'true');
        navigate('/dashboard');
      } else {
        setError('Invalid admin email or password.');
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background aesthetics */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-[60%] right-[10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 relative z-10">
        
        <div className="flex justify-center mb-8">
           <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shadow-inner">
             <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
               <path d="M12 2L2 12l3 3 7-7 7 7 3-3L12 2z"/>
               <path d="M12 7l-5 5v7h10v-7l-5-5z" opacity="0.8"/>
             </svg>
           </div>
        </div>

        <h2 className="text-2xl font-extrabold text-[#1a2f4c] text-center mb-2">Admin Secure Login</h2>
        <p className="text-slate-500 text-center text-sm mb-8">Enter your master credentials to access the central dashboard.</p>

        {error && (
          <div className="bg-red-50 text-red-600 border border-red-100 p-3 rounded-lg text-sm mb-6 font-medium flex items-center gap-2">
             <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
             {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Administrator Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 font-medium text-slate-800 transition-all" 
              placeholder="admin@company.com" 
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Vault Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 font-medium text-slate-800 transition-all" 
              placeholder="••••••••" 
              required 
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className={`w-full py-4 mt-4 font-bold rounded-xl transition-all shadow-lg ${isLoading ? 'bg-slate-400 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/30'}`}
          >
            {isLoading ? 'Authenticating...' : 'Access Dashboard'}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-slate-100 pt-6">
           <Link to="/" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-1">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
             Return to Public Site
           </Link>
        </div>

      </div>
    </div>
  );
}
