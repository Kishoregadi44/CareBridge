import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import NGOCard from '../components/NGOCard';
import { Search, Filter, Loader2, Building2 } from 'lucide-react';

const categories = ['All', 'Medical', 'Education', 'Food Security', 'Disaster Relief', 'Women Empowerment', 'Animal Welfare'];

export default function NGOsPage() {
  const [ngos, setNGOs] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onSnapshot(collection(db, 'ngos'), (snap) => {
      setNGOs(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
  }, []);

  const filtered = ngos.filter(n => {
    const matchSearch = n.name?.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || n.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-semibold mb-4">
            <Building2 className="w-4 h-4" /> Verified NGO Directory
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
            Discover <span className="text-gradient">Verified NGOs</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Every NGO is verified with MCA/Darpan registration. Donate with confidence.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search NGOs by name..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field pl-11"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="input-field pl-10 pr-8 appearance-none min-w-[180px] cursor-pointer"
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {/* Results count */}
        {!loading && (
          <p className="text-slate-400 text-sm mb-6">
            Showing <span className="text-white font-semibold">{filtered.length}</span> NGOs
          </p>
        )}

        {/* Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 text-blue-400 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-400">No NGOs found matching your criteria.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((n, i) => <NGOCard key={n.id} ngo={n} index={i} />)}
          </div>
        )}

        {/* Register CTA */}
        <div className="mt-16 glass rounded-3xl p-8 text-center" style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(124,58,237,0.15) 100%)' }}>
          <h2 className="text-2xl font-bold text-white mb-2">Is your NGO registered here?</h2>
          <p className="text-slate-400 mb-6">Get verified and reach thousands of donors across India.</p>
          <a href="/register-ngo"
            className="btn-primary inline-flex items-center gap-2">
            Register Your NGO
          </a>
        </div>
      </div>
    </div>
  );
}
