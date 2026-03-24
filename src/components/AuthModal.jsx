import React, { useState } from 'react';
import { X, Mail, Lock, User, MapPin, Banknote, Users, Calendar, Loader2, CheckCircle2 } from 'lucide-react';
import { signIn, signUp } from '../services/authService';

const TN_DISTRICTS = [
  'Ariyalur','Chengalpattu','Chennai','Coimbatore','Cuddalore','Dharmapuri',
  'Dindigul','Erode','Kallakurichi','Kancheepuram','Kanyakumari','Karur',
  'Krishnagiri','Madurai','Mayiladuthurai','Nagapattinam','Namakkal',
  'Nilgiris','Perambalur','Pudukkottai','Ramanathapuram','Ranipet',
  'Salem','Sivaganga','Tenkasi','Thanjavur','Theni','Thoothukudi',
  'Tiruchirappalli','Tirunelveli','Tirupattur','Tiruppur','Tiruvallur',
  'Tiruvannamalai','Tiruvarur','Vellore','Viluppuram','Virudhunagar'
];

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [view, setView] = useState('login'); // 'login' | 'signup' | 'success'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Login form state
  const [loginData, setLoginData] = useState({ email: '', password: '' });

  // Signup form state
  const [signupData, setSignupData] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    age: '', gender: '', income: '', district: ''
  });

  if (!isOpen) return null;

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await signIn(loginData.email, loginData.password);
      onAuthSuccess(data.user);
      onClose();
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (signupData.password !== signupData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!signupData.name || !signupData.age || !signupData.gender || !signupData.income || !signupData.district) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    try {
      await signUp(signupData);
      setView('success');
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const switchView = (v) => {
    setError('');
    setView(v);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">

        {/* Top bar */}
        <div className="bg-[#003366] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center">
              <span className="text-[#003366] font-bold text-sm">TN</span>
            </div>
            <span className="text-white font-bold text-base">
              {view === 'login' ? 'Citizen Login' : view === 'signup' ? 'Create Account' : 'Account Created'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {/* ─── SUCCESS VIEW ─── */}
          {view === 'success' && (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-9 h-9 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Account Created!</h3>
              <p className="text-gray-500 text-sm mb-6">
                A confirmation email has been sent. Please verify your email, then sign in.
              </p>
              <button
                onClick={() => switchView('login')}
                className="w-full py-2.5 bg-[#003366] text-white rounded-lg font-semibold hover:bg-[#002244] transition-colors"
              >
                Go to Sign In
              </button>
            </div>
          )}

          {/* ─── LOGIN VIEW ─── */}
          {view === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <p className="text-sm text-gray-500 mb-2">Sign in to access your scheme applications.</p>

              <InputField
                icon={<Mail className="w-4 h-4" />}
                type="email"
                placeholder="Email address"
                value={loginData.email}
                onChange={e => setLoginData({ ...loginData, email: e.target.value })}
                required
              />
              <InputField
                icon={<Lock className="w-4 h-4" />}
                type="password"
                placeholder="Password"
                value={loginData.password}
                onChange={e => setLoginData({ ...loginData, password: e.target.value })}
                required
              />

              {error && <ErrorMsg msg={error} />}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-[#003366] text-white rounded-lg font-semibold hover:bg-[#002244] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                Sign In
              </button>

              <div className="text-center pt-2 border-t border-gray-100">
                <p className="text-sm text-gray-500">
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchView('signup')}
                    className="text-[#003366] font-semibold hover:underline"
                  >
                    Create Account
                  </button>
                </p>
              </div>
            </form>
          )}

          {/* ─── SIGNUP VIEW ─── */}
          {view === 'signup' && (
            <form onSubmit={handleSignupSubmit} className="space-y-3 max-h-[65vh] overflow-y-auto pr-1">
              <p className="text-sm text-gray-500 mb-1">Fill in your details to create your citizen account.</p>

              <InputField
                icon={<User className="w-4 h-4" />}
                type="text"
                placeholder="Full Name"
                value={signupData.name}
                onChange={e => setSignupData({ ...signupData, name: e.target.value })}
                required
              />
              <InputField
                icon={<Mail className="w-4 h-4" />}
                type="email"
                placeholder="Email address"
                value={signupData.email}
                onChange={e => setSignupData({ ...signupData, email: e.target.value })}
                required
              />
              <InputField
                icon={<Lock className="w-4 h-4" />}
                type="password"
                placeholder="Password (min 8 characters)"
                value={signupData.password}
                onChange={e => setSignupData({ ...signupData, password: e.target.value })}
                required
              />
              <InputField
                icon={<Lock className="w-4 h-4" />}
                type="password"
                placeholder="Confirm Password"
                value={signupData.confirmPassword}
                onChange={e => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                required
              />

              <div className="border-t border-gray-100 pt-3">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Profile Details</p>
                <div className="space-y-3">
                  <InputField
                    icon={<Calendar className="w-4 h-4" />}
                    type="number"
                    placeholder="Age"
                    value={signupData.age}
                    onChange={e => setSignupData({ ...signupData, age: e.target.value })}
                    min={1} max={120}
                    required
                  />

                  {/* Gender */}
                  <div className="flex items-center gap-3 p-2.5 border border-gray-200 rounded-lg bg-gray-50">
                    <Users className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <select
                      value={signupData.gender}
                      onChange={e => setSignupData({ ...signupData, gender: e.target.value })}
                      required
                      className="flex-1 bg-transparent text-sm text-gray-700 outline-none"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Income */}
                  <div className="flex items-center gap-3 p-2.5 border border-gray-200 rounded-lg bg-gray-50">
                    <Banknote className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <select
                      value={signupData.income}
                      onChange={e => setSignupData({ ...signupData, income: e.target.value })}
                      required
                      className="flex-1 bg-transparent text-sm text-gray-700 outline-none"
                    >
                      <option value="">Monthly Income Range</option>
                      <option value="Below ₹5,000">Below ₹5,000</option>
                      <option value="₹5,000 – ₹10,000">₹5,000 – ₹10,000</option>
                      <option value="₹10,000 – ₹25,000">₹10,000 – ₹25,000</option>
                      <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
                      <option value="Above ₹50,000">Above ₹50,000</option>
                    </select>
                  </div>

                  {/* District */}
                  <div className="flex items-center gap-3 p-2.5 border border-gray-200 rounded-lg bg-gray-50">
                    <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <select
                      value={signupData.district}
                      onChange={e => setSignupData({ ...signupData, district: e.target.value })}
                      required
                      className="flex-1 bg-transparent text-sm text-gray-700 outline-none"
                    >
                      <option value="">Select District</option>
                      {TN_DISTRICTS.map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {error && <ErrorMsg msg={error} />}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-[#003366] text-white rounded-lg font-semibold hover:bg-[#002244] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                Create Account
              </button>

              <div className="text-center pt-1 border-t border-gray-100">
                <p className="text-sm text-gray-500">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchView('login')}
                    className="text-[#003366] font-semibold hover:underline"
                  >
                    Sign In
                  </button>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function InputField({ icon, ...props }) {
  return (
    <div className="flex items-center gap-3 p-2.5 border border-gray-200 rounded-lg bg-gray-50 focus-within:border-[#003366] focus-within:ring-1 focus-within:ring-[#003366]/20 transition-all">
      <span className="text-gray-400 flex-shrink-0">{icon}</span>
      <input
        {...props}
        className="flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder-gray-400"
      />
    </div>
  );
}

function ErrorMsg({ msg }) {
  return (
    <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
      {msg}
    </div>
  );
}
