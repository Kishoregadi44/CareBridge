import { useState, useRef } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { Upload, CheckCircle, AlertTriangle, FileText, X, Building2 } from 'lucide-react';

export default function NGORegistrationPage() {
  const { currentUser } = useAuth();
  const [form, setForm] = useState({ name: '', regNumber: '', address: '', city: '', category: 'Medical', description: '' });
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef();

  const categories = ['Medical', 'Education', 'Food Security', 'Disaster Relief', 'Women Empowerment', 'Animal Welfare'];

  const handleDrop = (e) => {
    e.preventDefault(); setDragging(false);
    const dropped = Array.from(e.dataTransfer.files).filter(f =>
      f.type === 'application/pdf' || f.type.startsWith('image/'));
    setFiles(prev => [...prev, ...dropped]);
  };

  const removeFile = (i) => setFiles(prev => prev.filter((_, idx) => idx !== i));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.regNumber || !form.address) {
      setError('Please fill all required fields.'); return;
    }
    setLoading(true); setError('');
    try {
      const uploadedUrls = [];
      for (const file of files) {
        const fileRef2 = ref(storage, `ngo-certificates/${Date.now()}-${file.name}`);
        await uploadBytes(fileRef2, file);
        uploadedUrls.push(await getDownloadURL(fileRef2));
      }
      await addDoc(collection(db, 'ngos'), {
        ...form,
        status: 'waitlist',
        certificateUrls: uploadedUrls,
        submittedBy: currentUser?.uid || 'anonymous',
        rating: 0, reviewCount: 0, verified: false,
        logoInitials: form.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
    } catch (err) {
      setError('Submission failed: ' + err.message);
    }
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="pt-24 pb-16 min-h-screen flex items-center justify-center">
        <div className="max-w-lg w-full mx-auto px-4">
          <div className="glass-card p-8 text-center">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Application Submitted!</h2>
            <p className="text-slate-400 mb-6">Your NGO registration is under review.</p>
            <div className="flex items-start gap-3 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl text-left mb-6">
              <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-yellow-300 font-semibold text-sm">Status: Waitlist</p>
                <p className="text-yellow-200/70 text-xs mt-0.5">An admin will verify your credentials and activate your NGO profile within 2-3 business days.</p>
              </div>
            </div>
            <a href="/" className="btn-primary inline-block">Back to Home</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-semibold mb-4">
            <Building2 className="w-4 h-4" /> NGO Registration
          </div>
          <h1 className="text-4xl font-black text-white mb-3">Register Your NGO</h1>
          <p className="text-slate-400">Get verified and connect with thousands of donors across India.</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
          {/* Legal Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Legal NGO Name *</label>
            <input className="input-field" placeholder="e.g. HelpFirst Foundation" value={form.name}
              onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
          </div>

          {/* Reg Number */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">MCA / Darpan Registration Number *</label>
            <input className="input-field" placeholder="e.g. MH/2020/0012345" value={form.regNumber}
              onChange={e => setForm(p => ({ ...p, regNumber: e.target.value }))} />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Category</label>
            <select className="input-field" value={form.category}
              onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Office Address *</label>
            <input className="input-field" placeholder="Full office address" value={form.address}
              onChange={e => setForm(p => ({ ...p, address: e.target.value }))} />
          </div>

          {/* City */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">City</label>
            <input className="input-field" placeholder="City" value={form.city}
              onChange={e => setForm(p => ({ ...p, city: e.target.value }))} />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">About Your NGO</label>
            <textarea className="input-field resize-none" rows={3} placeholder="Brief description of your mission..."
              value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Upload Certificates (PDF/Image)</label>
            <div
              onClick={() => fileRef.current.click()}
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                dragging ? 'border-blue-400 bg-blue-500/10' : 'border-slate-600 hover:border-slate-400'
              }`}>
              <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm text-slate-300 font-medium">Drop files here or click to upload</p>
              <p className="text-xs text-slate-500 mt-1">PDF or Image files • Max 10MB each</p>
              <input ref={fileRef} type="file" className="hidden" multiple accept=".pdf,image/*"
                onChange={e => setFiles(prev => [...prev, ...Array.from(e.target.files)])} />
            </div>
            {files.length > 0 && (
              <div className="mt-3 space-y-2">
                {files.map((f, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-slate-800 rounded-xl">
                    <FileText className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    <span className="text-sm text-slate-300 flex-1 truncate">{f.name}</span>
                    <button type="button" onClick={() => removeFile(i)} className="text-slate-500 hover:text-red-400">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">{error}</div>
          )}

          <button type="submit" disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
            {loading ? 'Submitting...' : 'Submit for Verification'}
          </button>
        </form>
      </div>
    </div>
  );
}
