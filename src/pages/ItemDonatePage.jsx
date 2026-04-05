import { Link } from 'react-router-dom';
import { ArrowLeft, Package, MapPin } from 'lucide-react';

export default function ItemDonatePage() {
  return (
    <div className="pt-20 pb-16 min-h-screen">
      <div className="max-w-3xl mx-auto px-4">
        <Link to="/ngos" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Item Requests
        </Link>
        
        <div className="glass-card p-6 sm:p-8 mb-6">
          <div className="flex items-start justify-between mb-2">
            <h1 className="text-2xl sm:text-3xl font-black text-white">Flood Relief Supplies</h1>
            <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full uppercase">Open</span>
          </div>
          <p className="text-slate-400 text-sm mb-1">by Green Earth NGO</p>
          <p className="flex items-center gap-1 text-slate-500 text-xs mb-6"><MapPin className="w-3 h-3"/> Bengaluru</p>
          
          <p className="text-slate-300 leading-relaxed mb-6">
            Urgent need for dry food, blankets, and basic hygiene items for flood-affected families.
          </p>
          
          <h3 className="text-lg font-bold text-white mb-4">Items Needed</h3>
          <div className="space-y-4">
            {/* Items */}
            <div className="border-b border-slate-800 pb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white font-semibold">Rice (5kg bags)</span>
                <span className="text-slate-400">200 / 500 bags</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: '40%' }} />
              </div>
            </div>
            <div className="border-b border-slate-800 pb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white font-semibold">Blankets</span>
                <span className="text-slate-400">100 / 300 pieces</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: '33%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white font-semibold">Soap & Sanitizer</span>
                <span className="text-slate-400">50 / 200 kits</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: '25%' }} />
              </div>
            </div>
          </div>
        </div>
        
        <form className="glass-card p-6 sm:p-8 space-y-6">
          <h2 className="text-lg font-bold text-white mb-4 border-b border-slate-800 pb-2 flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-400"/> Submit Your Donation
          </h2>
          
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-4">Select Items & Quantities</label>
            <div className="flex items-center gap-4 mb-3">
              <p className="w-1/3 text-sm text-slate-400">Rice (5kg bags)</p>
              <input type="number" min="0" className="input-field py-2 text-center" placeholder="Qty" />
              <span className="text-xs text-slate-500">bags</span>
            </div>
            <div className="flex items-center gap-4 mb-3">
              <p className="w-1/3 text-sm text-slate-400">Blankets</p>
              <input type="number" min="0" className="input-field py-2 text-center" placeholder="Qty" />
              <span className="text-xs text-slate-500">pieces</span>
            </div>
            <div className="flex items-center gap-4">
              <p className="w-1/3 text-sm text-slate-400">Soap & Sanitizer</p>
              <input type="number" min="0" className="input-field py-2 text-center" placeholder="Qty" />
              <span className="text-xs text-slate-500">kits</span>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Delivery Method</label>
            <select className="input-field py-2">
              <option>Self Drop-off at NGO</option>
              <option>Request Pickup</option>
              <option>Courier / App Delivery</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Notes (optional)</label>
            <textarea className="input-field min-h-[80px]" placeholder="Any notes for the NGO..." />
          </div>
          
          <button type="button" onClick={() => alert('Pledge submitted!')} className="btn-primary w-full">
            Submit Donation
          </button>
        </form>
      </div>
    </div>
  );
}
