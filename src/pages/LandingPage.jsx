import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, onSnapshot, query, limit } from 'firebase/firestore';
import { db } from '../firebase';
import EmergencyCard from '../components/EmergencyCard';
import NGOCard from '../components/NGOCard';
import { ArrowRight, Shield, Users, Heart, Zap, MapPin, TrendingUp } from 'lucide-react';

const stats = [
  { label: 'Verified NGOs', value: '6+', icon: Shield },
  { label: 'Total Raised', value: '₹2.09L+', icon: TrendingUp },
  { label: 'Lives Impacted', value: '50K+', icon: Heart },
  { label: 'Active Donors', value: '2,200+', icon: Users },
];

export default function LandingPage() {
  const [cases, setCases] = useState([]);
  const [ngos, setNGOs] = useState([]);

  useEffect(() => {
    const unsub1 = onSnapshot(query(collection(db, 'emergencyCases'), limit(3)), s =>
      setCases(s.docs.map(d => ({ id: d.id, ...d.data() }))));
    const unsub2 = onSnapshot(query(collection(db, 'ngos'), limit(4)), s =>
      setNGOs(s.docs.map(d => ({ id: d.id, ...d.data() }))));
    return () => { unsub1(); unsub2(); };
  }, []);

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-glow">
        {/* Animated blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="animate-float absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl" />
          <div className="animate-float-slow absolute top-1/3 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl" />
          <div className="animate-float absolute bottom-1/4 left-1/3 w-48 h-48 bg-cyan-600/15 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-sm text-blue-300 font-medium mb-8">
            <Zap className="w-4 h-4 text-yellow-400" />
            Real-time NGO & Emergency Platform for India
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            Bridge the Gap Between{' '}
            <span className="text-gradient">Compassion</span>{' '}
            and Change
          </h1>

          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Connect with verified NGOs, support emergency cases, donate essentials, and volunteer — 
            all in one transparent platform built for India.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/ngos" className="btn-primary flex items-center justify-center gap-2 text-base">
              Explore NGOs <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/emergency" className="btn-secondary flex items-center justify-center gap-2 text-base">
              Emergency Cases
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} className="glass rounded-2xl p-4">
                <Icon className="w-5 h-5 text-blue-400 mx-auto mb-2" />
                <p className="text-2xl font-black text-white">{value}</p>
                <p className="text-xs text-slate-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-blue-600 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 text-sm font-semibold text-blue-100">
            <span>✓ 100% Verified NGOs</span>
            <span>✓ Transparent Fundraising</span>
            <span>✓ Real-time Updates</span>
            <span>✓ Tax Benefits (80G)</span>
            <span>✓ Secure Payments</span>
          </div>
        </div>
      </div>

      {/* Emergency Cases */}
      {cases.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-black text-white mb-2">Urgent Cases</h2>
              <p className="text-slate-400">Lives depending on your support right now</p>
            </div>
            <Link to="/emergency" className="hidden sm:flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium text-sm">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cases.map(c => <EmergencyCard key={c.id} caseData={c} />)}
          </div>
        </section>
      )}

      {/* NGOs */}
      {ngos.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 pb-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-black text-white mb-2">Verified NGOs</h2>
              <p className="text-slate-400">Trusted organisations making a difference</p>
            </div>
            <Link to="/ngos" className="hidden sm:flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium text-sm">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ngos.map((n, i) => <NGOCard key={n.id} ngo={n} index={i} />)}
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="relative overflow-hidden glass rounded-3xl p-10 text-center" style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.2) 0%, rgba(124,58,237,0.2) 100%)' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10" />
          <div className="relative z-10">
            <MapPin className="w-10 h-10 text-blue-400 mx-auto mb-4" />
            <h2 className="text-3xl font-black text-white mb-3">Find NGOs Near You</h2>
            <p className="text-slate-300 mb-6">Discover verified NGOs within 20km of your location</p>
            <Link to="/nearby" className="btn-primary inline-flex items-center gap-2">
              Open Map <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-blue-600 rounded-lg">
              <Heart className="w-4 h-4 text-white" fill="white" />
            </div>
            <span className="font-bold text-white">CareBridge</span>
          </div>
          <p className="text-sm text-slate-500">© 2026 CareBridge. Making compassion count.</p>
          <div className="flex gap-4 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
