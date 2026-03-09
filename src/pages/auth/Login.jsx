import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import Card from '../../components/common/Card';
import Tabs from '../../components/common/Tabs';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Checkbox from '../../components/common/Checkbox';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});

  const validateEmail = (val) => {
    const res = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val) return 'Email is required';
    if (!res.test(val)) return 'Invalid email format';
    return '';
  };

  const validatePassword = (val) => {
    if (!val) return 'Password is required';
    if (val.length < 6) return 'Password too short';
    return '';
  };

  useEffect(() => {
    const newErrors = {};
    if (email) newErrors.email = validateEmail(email);
    if (password) newErrors.password = validatePassword(password);
    setErrors(newErrors);
  }, [email, password]);

  const isValid = !errors.email && !errors.password && email && password && rememberMe;

  const handleLogin = (e) => {
    e.preventDefault();
    if (isValid) {
      localStorage.setItem('token', 'mock-token');
      navigate('/');
    }
  };

  return (
    <Card className="w-full max-w-[480px] p-10 bg-[#0D1525]/80 border-slate-800/50 shadow-2xl backdrop-blur-xl rounded-[32px]">
      <div className="space-y-8">
        <Tabs 
          tabs={[
            { id: 'login', label: 'Login' },
            { id: 'signup', label: 'Sign Up' }
          ]}
          activeTab="login"
          onTabChange={(id) => id === 'signup' && navigate('/register')}
          className="bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800/50"
        />

        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-white tracking-tight">Welcome Back</h2>
          <p className="text-slate-400 text-sm">Access your charging dashboard securely.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Work Email</label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors z-10">
                <Mail className="w-4 h-4" />
              </div>
              <Input 
                placeholder="name@voltcharge.com" 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-12 bg-slate-900/40 border-slate-800/50 focus:border-blue-500/50 h-14 rounded-2xl"
                error={errors.email}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center px-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Password</label>
              <Link to="#" className="text-[10px] font-bold text-blue-500 hover:text-blue-400 uppercase tracking-widest">Forgot?</Link>
            </div>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors z-10">
                <Lock className="w-4 h-4" />
              </div>
              <Input 
                placeholder="••••••••" 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-12 bg-slate-900/40 border-slate-800/50 focus:border-blue-500/50 h-14 rounded-2xl"
                error={errors.password}
              />
            </div>
          </div>

          <Checkbox 
            label="Keep me logged in for 30 days" 
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="py-2"
          />

          <div className="h-14">
            {isValid ? (
              <Button type="submit" className="w-full h-full rounded-2xl text-base font-bold flex items-center justify-center space-x-2 group">
                <span>Sign Into Dashboard</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            ) : (
              <div className="w-full h-full rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center text-slate-600 font-bold cursor-not-allowed">
                Sign Into Dashboard
              </div>
            )}
          </div>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-800/50"></div>
          </div>
          <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">
            <span className="bg-[#0D1525] px-4">Secure SSO</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center space-x-3 h-14 rounded-2xl border border-slate-800/50 bg-slate-900/30 hover:bg-slate-800/50 transition-all">
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" />
            <span className="text-sm font-bold text-slate-300">Google</span>
          </button>
          <button className="flex items-center justify-center space-x-3 h-14 rounded-2xl border border-slate-800/50 bg-slate-900/30 hover:bg-slate-800/50 transition-all">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.702z" />
            </svg>
            <span className="text-sm font-bold text-slate-300">Apple</span>
          </button>
        </div>

        <p className="text-center text-xs text-slate-500">
          Enterprise customer? <Link to="#" className="text-blue-500 hover:text-blue-400 font-bold">Contact sales</Link> for custom integrations.
        </p>
      </div>
    </Card>
  );
};

export default Login;
