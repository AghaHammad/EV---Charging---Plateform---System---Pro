import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';
import Card from '../../components/common/Card';
import Tabs from '../../components/common/Tabs';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Checkbox from '../../components/common/Checkbox';

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({});
  const [strength, setStrength] = useState(0);

  const validateName = (val) => {
    if (!val) return 'Name is required';
    
    const res = /^[A-Z][a-z]*(\s[A-Z][a-z]*)*$/;
    if (!res.test(val)) return 'Capitalize first letter, alphabets only';
    return '';
  };

  const validateEmail = (val) => {
    const res = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val) return 'Email is required';
    if (!res.test(val)) return 'Invalid email format';
    return '';
  };

  const calculateStrength = (val) => {
    let s = 0;
    if (val.length >= 6) s++;
    if (/[A-Z]/.test(val) && /[0-9]/.test(val)) s++;
    if (/[^A-Za-z0-9]/.test(val)) s++;
    return s;
  };

  useEffect(() => {
    const newErrors = {};
    if (name) newErrors.name = validateName(name);
    if (email) newErrors.email = validateEmail(email);
    if (password) {
      setStrength(calculateStrength(password));
      if (password.length < 6) newErrors.password = 'Too short';
    }
    if (confirmPassword && confirmPassword !== password) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
  }, [name, email, password, confirmPassword]);

  const isValid = !errors.name && !errors.email && !errors.password && !errors.confirmPassword && name && email && password && confirmPassword && agree;

  const handleRegister = (e) => {
    e.preventDefault();
    if (isValid) navigate('/login');
  };

  return (
    <Card className="w-full max-w-[480px] p-10 bg-[#0D1525]/80 border-slate-800/50 shadow-2xl backdrop-blur-xl rounded-[32px]">
      <div className="space-y-8">
        <Tabs 
          tabs={[
            { id: 'login', label: 'Login' },
            { id: 'signup', label: 'Sign Up' }
          ]}
          activeTab="signup"
          onTabChange={(id) => id === 'login' && navigate('/login')}
          className="bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800/50"
        />

        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-white tracking-tight">Create Account</h2>
          <p className="text-slate-400 text-sm">Join the next generation of transit.</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors z-10">
                <User className="w-4 h-4" />
              </div>
              <Input 
                placeholder="John Doe" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="pl-12 bg-slate-900/40 border-slate-800/50 focus:border-blue-500/50 h-14 rounded-2xl"
                error={errors.name}
              />
            </div>
          </div>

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
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Password</label>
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
            {password && (
              <div className="px-1 space-y-1.5">
                <div className="flex gap-1 h-1">
                  <div className={`flex-1 rounded-full transition-colors ${strength >= 1 ? (strength === 1 ? 'bg-red-500' : strength === 2 ? 'bg-yellow-500' : 'bg-green-500') : 'bg-slate-800'}`}></div>
                  <div className={`flex-1 rounded-full transition-colors ${strength >= 2 ? (strength === 2 ? 'bg-yellow-500' : 'bg-green-500') : 'bg-slate-800'}`}></div>
                  <div className={`flex-1 rounded-full transition-colors ${strength >= 3 ? 'bg-green-500' : 'bg-slate-800'}`}></div>
                </div>
                <p className={`text-[10px] font-bold uppercase tracking-wider ${strength === 1 ? 'text-red-500' : strength === 2 ? 'text-yellow-500' : strength === 3 ? 'text-green-500' : 'text-slate-600'}`}>
                  {strength === 1 ? 'Weak' : strength === 2 ? 'Medium' : strength === 3 ? 'Strong' : ''}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Confirm Password</label>
            <Input 
              placeholder="••••••••" 
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="bg-slate-900/40 border-slate-800/50 focus:border-blue-500/50 h-14 rounded-2xl"
              error={errors.confirmPassword}
            />
          </div>

          <Checkbox 
            label="I agree to the Terms and Privacy Policy" 
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="py-2"
          />

          <div className="h-14">
            {isValid ? (
              <Button type="submit" className="w-full h-full rounded-2xl text-base font-bold flex items-center justify-center space-x-2 group">
                <span>Create Account</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            ) : (
              <div className="w-full h-full rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center text-slate-600 font-bold cursor-not-allowed">
                Create Account
              </div>
            )}
          </div>
        </form>

        <p className="text-center text-xs text-slate-500">
          Already have an account? <Link to="/login" className="text-blue-500 hover:text-blue-400 font-bold">Sign in</Link>
        </p>
      </div>
    </Card>
  );
};

export default Register;
