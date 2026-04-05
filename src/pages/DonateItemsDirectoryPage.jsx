import { Link } from 'react-router-dom';
import { Package, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';

const requests = [
  { id: 'req-1', title: 'Flood Relief Supplies', ngo: 'Green Earth NGO', location: 'Bengaluru', status: 'Open', items: ['Rice', 'Blankets', 'Sanitizer'] },
  { id: 'req-2', title: 'Winter Clothing Drive', ngo: 'Himalayan Relief', location: 'Shimla', status: 'Urgent', items: ['Jackets', 'Socks', 'Thermals'] },
  { id: 'req-3', title: 'School Books & Stationery', ngo: 'Education First', location: 'Pune', status: 'Open', items: ['Notebooks', 'Pencils', 'Bags'] },
  { id: 'req-4', title: 'Medical Kits for Rural Clinics', ngo: 'HelpFirst Foundation', location: 'Mumbai', status: 'Urgent', items: ['First Aid', 'Bandages'] },
];

export default function DonateItemsDirectoryPage() {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full text-purple-400 text-sm font-semibold mb-4">
            <Package className="w-4 h-4" /> Item Donations
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
            Fulfill <span className="text-gradient">Item Requests</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Not all donations are monetary. Browse urgent material needs from verified NGOs and pledge your support.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {requests.map(req => (
            <div key={req.id} className="glass-card p-6 flex flex-col group hover:border-slate-500 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-white mb-1">{req.title}</h3>
                <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase ${req.status === 'Urgent' ? 'bg-red-500/20 text-red-500 border border-red-500/30' : 'bg-blue-600/20 text-blue-400 border border-blue-500/30'}`}>
                  {req.status}
                </span>
              </div>
              <p className="text-sm font-semibold text-slate-400 mb-4">{req.ngo} • <MapPin className="w-3 h-3 inline pb-0.5" /> {req.location}</p>
              
              <div className="space-y-2 mb-6 bg-slate-800/30 p-4 rounded-xl border border-slate-700/50">
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-2">Items Needed:</p>
                <div className="flex flex-wrap gap-2">
                  {req.items.map(i => (
                    <span key={i} className="flex items-center gap-1 px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-slate-300">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" /> {i}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="mt-auto pt-4 border-t border-slate-800 flex justify-end">
                <Link to={`/item-donation`} className="btn-primary py-2 px-6 text-sm flex items-center gap-2">
                  Fulfill Request <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
