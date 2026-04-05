import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import DonationModal from '../components/DonationModal';
import { Heart, Star, MapPin, CheckCircle, ArrowLeft, Loader2, Calendar, Package, Users, MessageSquare } from 'lucide-react';

export default function NGODetailPage() {
  const { id } = useParams();
  const [ngo, setNgo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('About');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchNgo = async () => {
      try {
        const d = await getDoc(doc(db, 'ngos', id));
        if (d.exists()) setNgo({ id: d.id, ...d.data() });
      } catch(e) { console.error(e); }
      setLoading(false);
    };
    fetchNgo();
  }, [id]);

  if (loading) return <div className="pt-24 pb-16 flex justify-center"><Loader2 className="w-10 h-10 text-blue-400 animate-spin" /></div>;
  if (!ngo) return <div className="pt-24 pb-16 text-center text-slate-400">NGO not found.</div>;

  const tabs = ['About', 'Campaigns (2)', 'Item Requests (1)', 'Volunteer (2)', 'Reviews (1)'];

  return (
    <div className="pt-20 pb-16 min-h-screen">
      <div className="max-w-5xl mx-auto px-4">
        <Link to="/ngos" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to NGOs
        </Link>

        {/* Header Block */}
        <div className="glass-card overflow-hidden mb-8">
          <div className="h-48 bg-slate-800 relative">
            <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200&q=80" alt="NGO Banner" className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent" />
          </div>
          <div className="px-8 pb-8 relative">
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-xl border-4 border-slate-900 absolute -top-10">
              {ngo.logoInitials}
            </div>
            <div className="pt-12 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-black text-white">{ngo.name}</h1>
                  {ngo.status === 'verified' && <span className="badge-verified"><CheckCircle className="w-4 h-4" /> Verified</span>}
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">{ngo.category}</span>
                  <div className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {ngo.city || 'India'}</div>
                  <div className="flex items-center gap-1"><Heart className="w-4 h-4 text-pink-400" /> +91 99XXXXXX99</div>
                </div>
              </div>
              <button onClick={() => setIsModalOpen(true)} className="btn-primary flex items-center justify-center gap-2">
                <Heart className="w-4 h-4" /> Donate
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-4 text-center">
            <p className="text-xl font-bold text-white">₹14,50,000</p>
            <p className="text-xs text-slate-400 mt-1">Total Raised</p>
          </div>
          <div className="glass-card p-4 text-center">
            <p className="text-xl font-bold text-white flex items-center justify-center gap-1"><Star className="w-4 h-4 text-yellow-400 fill-yellow-400"/> {ngo.rating || '4.5'}/5</p>
            <p className="text-xs text-slate-400 mt-1">Rating</p>
          </div>
          <div className="glass-card p-4 text-center">
            <p className="text-xl font-bold text-white">{ngo.reviewCount || 28}</p>
            <p className="text-xs text-slate-400 mt-1">Reviews</p>
          </div>
          <div className="glass-card p-4 text-center">
            <p className="text-xl font-bold text-white">124</p>
            <p className="text-xs text-slate-400 mt-1">Volunteers</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto gap-2 border-b border-slate-800 mb-6 pb-2">
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t.split(' ')[0])} className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${activeTab === t.split(' ')[0] ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}>
              {t}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="glass-card p-6">
          {activeTab === 'About' && (
            <div className="space-y-4">
              <p className="text-slate-300 leading-relaxed text-sm md:text-base">{ngo.description || 'Working to bring hope to underprivileged communities.'}</p>
              <div className="p-4 bg-slate-800/50 rounded-xl text-sm">
                <span className="text-slate-500">Registration Number: </span>
                <span className="text-white font-semibold">{ngo.registeredNumber || 'REG-MH-2018-001'}</span>
              </div>
            </div>
          )}
          {activeTab === 'Campaigns' && (
            <div className="text-center py-10">
              <Calendar className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400">View active charity campaigns here.</p>
            </div>
          )}
          {activeTab === 'Item' && (
            <div>
              <h3 className="text-lg font-bold text-white mb-4">Item Donations Needed</h3>
              <div className="p-4 border border-slate-700 bg-slate-800/20 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white">Flood Relief Supplies</h4>
                  <p className="text-xs text-slate-400 mt-1">Dry food, blankets, hygiene items.</p>
                </div>
                <Link to={`/item-donation`} className="btn-primary text-xs px-4 py-2">Fulfill Request</Link>
              </div>
            </div>
          )}
          {activeTab === 'Volunteer' && (
            <div>
              <h3 className="text-lg font-bold text-white mb-4">Open Volunteer Roles</h3>
              <div className="p-4 border border-slate-700 bg-slate-800/20 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white">Teaching Assistant</h4>
                  <p className="text-xs text-slate-400 mt-1">Mumbai • 4 hours/week</p>
                </div>
                <Link to={`/volunteer-apply`} className="btn-secondary text-xs px-4 py-2">Apply Now</Link>
              </div>
            </div>
          )}
          {activeTab === 'Reviews' && (
             <div className="text-center py-10">
               <MessageSquare className="w-10 h-10 text-slate-600 mx-auto mb-3" />
               <p className="text-slate-400">No reviews yet.</p>
             </div>
          )}
        </div>

        <DonationModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          ngoName={ngo.name} 
          caseTitle="General Donation" 
        />
      </div>
    </div>
  );
}
