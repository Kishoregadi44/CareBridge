import { useState, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Heart, Mail, Lock, User, MapPin, Eye, EyeOff, Loader2, Upload, FileText, X } from 'lucide-react';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, storage } from '../firebase';

export default function LoginPage() {
  const [params] = useSearchParams();
  const [mode, setMode] = useState(params.get('mode') === 'register' ? 'register' : 'login');
  const [role, setRole] = useState('donor');
  const [form, setForm] = useState({ email: '', password: '', name: '', city: '', regNumber: '', address: '', description: '', category: 'Medical' });
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const fileRef = useRef();

  const categories = ['Medical', 'Education', 'Food Security', 'Disaster Relief', 'Women Empowerment', 'Animal Welfare'];

  const handleDrop = (e) => {
    e.preventDefault(); setDragging(false);
    const dropped = Array.from(e.dataTransfer.files).filter(f => f.type === 'application/pdf' || f.type.startsWith('image/'));
    setFiles(prev => [...prev, ...dropped]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    let finalUser = null;
    
    try {
      if (mode === 'login') {
        const cred = await login(form.email, form.password);
        finalUser = cred.user;
      } else {
        try {
          finalUser = await register(form.email, form.password, role, form.name, form.city);
        } catch (regErr) {
          if (regErr.code === 'auth/email-already-in-use') {
             const cred = await login(form.email, form.password);
             finalUser = cred.user;
          } else {
             throw regErr;
          }
        }

        // Upload NGO dependencies ONLY if its a new NGO registration
        if (role === 'ngo' && finalUser) {
          const uploadedUrls = [];
          for (const file of files) {
            const fileStorageRef = ref(storage, `ngo-certificates/${Date.now()}-${file.name}`);
            await uploadBytes(fileStorageRef, file);
            uploadedUrls.push(await getDownloadURL(fileStorageRef));
          }
          await addDoc(collection(db, 'ngos'), {
            name: form.name,
            regNumber: form.regNumber,
            address: form.address,
            city: form.city,
            category: form.category || 'Medical',
            description: form.description || '',
            status: 'waitlist',
            certificateUrls: uploadedUrls,
            submittedBy: finalUser.uid,
            rating: 0, reviewCount: 0, verified: false,
            logoInitials: form.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
            createdAt: serverTimestamp(),
          });
        }
      }
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      if (err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        setError("Email already in use. Auto-login failed: Incorrect password.");
      } else {
        setError(`[${err.code}] ${err.message}`);
      }
    }
    setLoading(false);
  };

  return (
    <div className="pt-16 min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-600 rounded-2xl shadow-xl shadow-blue-500/30 mb-4">
            <Heart className="w-7 h-7 text-white" fill="white" />
          </div>
          <h1 className="text-2xl font-black text-white">CareBridge</h1>
          <p className="text-slate-400 text-sm mt-1">Bridge the gap between compassion and change</p>
        </div>

        <div className="glass-card p-8">
          {/* Mode Toggle */}
          <div className="flex bg-slate-900 rounded-xl p-1 mb-6">
            {['login', 'register'].map(m => (
              <button key={m} onClick={() => { setMode(m); setError(''); }}
                className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  mode === m ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
                }`}>
                {m === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          {/* Role Switcher (register only) */}
          {mode === 'register' && (
            <div className="flex bg-slate-900 rounded-xl p-1 mb-6">
              {[['donor', 'Donor / User'], ['ngo', 'NGO Representative']].map(([r, label]) => (
                <button key={r} onClick={() => setRole(r)}
                  className={`flex-1 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                    role === r ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
                  }`}>
                  {label}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input className="input-field pl-11" placeholder="Full name" required
                  value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input className="input-field pl-11" type="email" placeholder="Email address" required
                value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input className="input-field pl-11 pr-11" type={showPwd ? 'text' : 'password'} placeholder="Password" required
                value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} />
              <button type="button" onClick={() => setShowPwd(!showPwd)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {mode === 'register' && (
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input className="input-field pl-11" placeholder="Your city" 
                  value={form.city} onChange={e => setForm(p => ({ ...p, city: e.target.value }))} />
              </div>
            )}

            {mode === 'register' && role === 'ngo' && (
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <p className="text-sm font-bold text-slate-300">NGO Verification Details</p>
                
                <input className="input-field" placeholder="Darpan / MCA Registration Number *" required
                  value={form.regNumber} onChange={e => setForm(p => ({ ...p, regNumber: e.target.value }))} />
                
                <input className="input-field" placeholder="Full Office Address *" required
                  value={form.address} onChange={e => setForm(p => ({ ...p, address: e.target.value }))} />
                
                <div className="grid grid-cols-2 gap-4">
                  <select className="input-field" value={form.category}
                    onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                
                <textarea className="input-field resize-none" rows={2} placeholder="About your NGO..."
                  value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />

                <div>
                  <div
                    onClick={() => fileRef.current.click()}
                    onDragOver={e => { e.preventDefault(); setDragging(true); }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors ${
                      dragging ? 'border-blue-400 bg-blue-500/10' : 'border-slate-600 hover:border-slate-400'
                    }`}>
                    <Upload className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                    <p className="text-xs text-slate-400">PDF/Image verification documents</p>
                    <input ref={fileRef} type="file" className="hidden" multiple accept=".pdf,image/*"
                      onChange={e => setFiles(prev => [...prev, ...Array.from(e.target.files)])} />
                  </div>
                  {files.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {files.map((f, i) => (
                        <div key={i} className="flex items-center gap-2 p-2 bg-slate-800/50 rounded-lg text-xs">
                          <FileText className="w-3 h-3 text-blue-400" />
                          <span className="text-slate-300 flex-1 truncate">{f.name}</span>
                          <button type="button" onClick={() => setFiles(prev => prev.filter((_, idx) => idx !== i))} className="text-slate-500 hover:text-red-400">
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 mt-2">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
              {mode === 'login' ? 'Register here' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
