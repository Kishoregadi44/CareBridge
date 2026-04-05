import { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Heart, TrendingUp, Users, Award, FileText, Download, Activity } from 'lucide-react';

export default function DashboardPage() {
  const { currentUser, userProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [donations, setDonations] = useState([]);
  const [myNgo, setMyNgo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) { navigate('/login'); return; }
    
    setLoading(true);
    let unsubNgo = () => {};
    
    if (userProfile?.role === 'ngo') {
      const ngoQ = query(collection(db, 'ngos'), where('submittedBy', '==', currentUser.uid));
      unsubNgo = onSnapshot(ngoQ, snap => {
        if (!snap.empty) setMyNgo({ id: snap.docs[0].id, ...snap.docs[0].data() });
      });
    }

    const q = query(collection(db, 'donations'), where('donorId', '==', currentUser.uid));
    const unsubDonations = onSnapshot(q, snap => {
      setDonations(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });

    return () => { unsubNgo(); unsubDonations(); };
  }, [currentUser, userProfile, navigate]);

  const totalDonated = donations.reduce((s, d) => s + (d.amount || 0), 0);
  const totalLives = Math.floor(totalDonated / 500);

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black text-white mb-1">
              Welcome back, {userProfile?.name?.split(' ')[0] || 'Friend'} 👋
            </h1>
            <p className="text-slate-400">
              {userProfile?.role === 'ngo' ? 'NGO Dashboard' : 'Donor Dashboard'} • {userProfile?.city || 'India'}
            </p>
          </div>
          <div className="flex gap-3">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              userProfile?.role === 'ngo' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
            }`}>
              {userProfile?.role === 'ngo' ? 'NGO Account' : 'Donor Account'}
            </span>
          </div>
        </div>

        {/* NGO Status Widget */}
        {userProfile?.role === 'ngo' && (
          <div className="glass-card p-6 mb-8 border-purple-500/30 bg-gradient-to-br from-slate-900 to-slate-900/50">
            <h3 className="text-xl font-bold text-white mb-4">My NGO Application</h3>
            {myNgo ? (
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                <div>
                  <h4 className="font-bold text-white text-lg">{myNgo.name}</h4>
                  <p className="text-sm text-slate-400">Reg: {myNgo.regNumber}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    myNgo.status === 'verified' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
                  }`}>
                    Status: {myNgo.status}
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-slate-400 p-4 border border-slate-700 border-dashed rounded-xl">
                You haven't submitted your NGO application yet.{' '}
                <a href="/register-ngo" className="text-blue-400 hover:text-blue-300 font-bold ml-1">Apply Now</a>
              </div>
            )}
          </div>
        )}

        {/* Impact Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Total Donated', value: `₹${totalDonated.toLocaleString('en-IN')}`, icon: TrendingUp, color: 'text-blue-400', bg: 'bg-blue-500/10' },
            { label: 'Donations Made', value: donations.length, icon: Heart, color: 'text-pink-400', bg: 'bg-pink-500/10' },
            { label: 'Lives Impacted', value: totalLives, icon: Users, color: 'text-green-400', bg: 'bg-green-500/10' },
            { label: 'Tax Savings', value: `₹${Math.floor(totalDonated * 0.5).toLocaleString('en-IN')}`, icon: Award, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
          ].map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className="glass-card p-6">
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-4`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <p className="text-2xl font-black text-white mb-1">{value}</p>
              <p className="text-sm text-slate-400">{label}</p>
            </div>
          ))}
        </div>

        {/* Total Impact Card */}
        <div className="glass-card p-6 mb-8 flex flex-col sm:flex-row items-center gap-6" style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(16,185,129,0.15) 100%)' }}>
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl flex items-center justify-center flex-shrink-0">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-1">Your Total Impact</h3>
            <p className="text-slate-300">
              {totalLives > 0
                ? `Your generosity has helped approximately ${totalLives} lives directly.`
                : 'Make your first donation to start impacting lives across India.'}
            </p>
          </div>
        </div>

        {/* Donation History */}
        <div className="glass-card overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-400" /> Donation History
            </h2>
            {donations.length > 0 && (
              <button className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors">
                <Download className="w-4 h-4" /> Export
              </button>
            )}
          </div>

          {loading ? (
            <div className="p-12 text-center text-slate-400">Loading...</div>
          ) : donations.length === 0 ? (
            <div className="p-12 text-center">
              <Heart className="w-12 h-12 text-slate-700 mx-auto mb-3" />
              <p className="text-slate-400">No donations yet.</p>
              <a href="/emergency" className="btn-primary inline-block mt-4 text-sm">Donate to a cause</a>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-xs text-slate-500 uppercase tracking-wider border-b border-slate-800">
                    <th className="text-left px-6 py-4">NGO / Case</th>
                    <th className="text-right px-6 py-4">Amount</th>
                    <th className="text-right px-6 py-4">Date</th>
                    <th className="text-center px-6 py-4">Tax Benefit</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((d, i) => (
                    <tr key={d.id} className={`border-b border-slate-800/50 hover:bg-white/5 transition-colors ${i % 2 === 0 ? '' : 'bg-white/2'}`}>
                      <td className="px-6 py-4">
                        <p className="text-white text-sm font-medium">{d.ngoName || 'NGO'}</p>
                        <p className="text-slate-500 text-xs">{d.caseTitle || 'General donation'}</p>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-green-400 font-bold">₹{(d.amount || 0).toLocaleString('en-IN')}</span>
                      </td>
                      <td className="px-6 py-4 text-right text-slate-400 text-sm">
                        {d.timestamp?.toDate?.()?.toLocaleDateString('en-IN') || 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="px-3 py-1.5 bg-yellow-500/15 text-yellow-400 border border-yellow-500/30 rounded-lg text-xs font-semibold hover:bg-yellow-500/25 transition-colors">
                          Claim 80G
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
