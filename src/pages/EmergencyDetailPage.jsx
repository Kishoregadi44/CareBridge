import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import ProgressBar from '../components/ProgressBar';
import DonationModal from '../components/DonationModal';
import { Heart, AlertCircle, ArrowLeft, Loader2, Users, CheckCircle } from 'lucide-react';

export default function EmergencyDetailPage() {
  const { id } = useParams();
  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchCase = async () => {
      try {
        const d = await getDoc(doc(db, 'emergencyCases', id));
        if (d.exists()) setCaseData({ id: d.id, ...d.data() });
      } catch(e) { console.error(e); }
      setLoading(false);
    };
    fetchCase();
  }, [id]);

  if (loading) return <div className="pt-24 pb-16 flex justify-center"><Loader2 className="w-10 h-10 text-blue-400 animate-spin" /></div>;
  if (!caseData) return <div className="pt-24 pb-16 text-center text-slate-400">Emergency Case not found.</div>;

  const progress = Math.min(((caseData.amountRaised || 0) / (caseData.goal || 1)) * 100, 100);

  return (
    <div className="pt-20 pb-16 min-h-screen">
      <div className="max-w-3xl mx-auto px-4">
        <Link to="/emergency" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Emergency Cases
        </Link>
        
        <div className="glass-card overflow-hidden">
          {/* Banner */}
          <div className="h-64 sm:h-80 relative">
            <img src={caseData.imageUrl} alt={caseData.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent" />
          </div>
          
          {/* Content */}
          <div className="p-6 sm:p-8 -mt-16 relative z-10">
            <div className="flex gap-2 mb-4">
              {caseData.urgent && (
                <span className="badge-urgent shadow-lg"><AlertCircle className="w-3 h-3" /> URGENT</span>
              )}
              <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                {caseData.category}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white mb-2 leading-tight">
              {caseData.title}
            </h1>
            <p className="text-sm text-slate-400 mb-8">by Verified NGO</p>

            {/* Progress Section */}
            <div className="space-y-4 mb-8">
              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full transition-all duration-1000" style={{ width: `${progress}%` }} />
              </div>
              <div className="flex justify-between text-xs text-slate-400 font-medium">
                <span>{progress.toFixed(0)}% funded</span>
                <span>₹{(caseData.amountRaised).toLocaleString('en-IN')} of ₹{(caseData.goal).toLocaleString('en-IN')}</span>
              </div>
              
              <div className="grid grid-cols-3 divide-x divide-slate-800 bg-slate-800/30 rounded-2xl py-4 border border-slate-700/50">
                <div className="text-center px-2">
                  <p className="text-xl sm:text-2xl font-bold text-blue-400">₹{caseData.amountRaised.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">Raised</p>
                </div>
                <div className="text-center px-2">
                  <p className="text-xl sm:text-2xl font-bold text-slate-300">₹{caseData.goal.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">Goal</p>
                </div>
                <div className="text-center px-2">
                  <p className="text-xl sm:text-2xl font-bold text-emerald-400 flex items-center justify-center gap-1.5"><Users className="w-5 h-5"/> {caseData.donorCount}</p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">Donors</p>
                </div>
              </div>
            </div>

            <button onClick={() => setIsModalOpen(true)} className="w-full flex items-center justify-center gap-2 py-4 bg-red-600 hover:bg-red-500 text-white text-lg font-bold rounded-2xl transition-all shadow-lg shadow-red-600/30">
              <Heart className="w-5 h-5" /> Donate Now
            </button>
          </div>
        </div>

        {/* About Section */}
        <div className="glass-card p-6 sm:p-8 mt-6">
          <h2 className="text-xl font-bold text-white mb-4">About This Case</h2>
          <p className="text-slate-300 leading-relaxed">
            {caseData.description}
          </p>
          <div className="mt-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 text-sm flex items-start gap-3">
            <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p>This emergency case has been <strong className="text-green-300">verified</strong> by CareBridge admin. All funds go directly to the verified organization handling the ground work.</p>
          </div>
        </div>
        
        <DonationModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          ngoName="Verified Partner NGO" 
          caseTitle={caseData.title} 
        />
      </div>
    </div>
  );
}
