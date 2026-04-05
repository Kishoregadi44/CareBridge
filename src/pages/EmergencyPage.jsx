import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import EmergencyCard from '../components/EmergencyCard';
import { AlertCircle, Loader2 } from 'lucide-react';

const categories = ['All', 'Medical', 'Disaster', 'Food', 'Relief', 'Education'];

export default function EmergencyPage() {
  const [cases, setCases] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'emergencyCases'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      setCases(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsub;
  }, []);

  const filtered = filter === 'All' ? cases : cases.filter(c => c.category === filter);

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-full text-red-400 text-sm font-semibold mb-4">
            <AlertCircle className="w-4 h-4" /> Live Emergency Cases
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
            Cases Needing Your Help <span className="text-gradient">Right Now</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Real-time updates from verified NGOs on the ground. Every donation is tracked and transparent.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === cat
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'glass text-slate-300 hover:text-white hover:bg-white/10'
              }`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-10 h-10 text-blue-400 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-400">No cases found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(c => <EmergencyCard key={c.id} caseData={c} />)}
          </div>
        )}
      </div>
    </div>
  );
}
