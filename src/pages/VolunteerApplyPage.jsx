import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Users } from 'lucide-react';

export default function VolunteerApplyPage() {
  return (
    <div className="pt-20 pb-16 min-h-screen">
      <div className="max-w-3xl mx-auto px-4">
        <Link to="/ngos" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Opportunities
        </Link>
        
        <div className="glass-card p-6 sm:p-8 mb-6">
          <h1 className="text-2xl sm:text-3xl font-black text-white mb-2">Teaching Assistant</h1>
          <p className="text-blue-400 font-semibold mb-6">Hope Foundation</p>
          <p className="text-slate-300 leading-relaxed mb-6">
            Help teach basic literacy and numeracy to children aged 8-14 at our community learning center in Dharavi, Mumbai.
          </p>
          
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400 mb-6">
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Mumbai</div>
            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> 4 hours per week</div>
            <div className="flex items-center gap-2"><Users className="w-4 h-4" /> 0 applied</div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-white">Skills Required</h3>
            <div className="flex gap-2 text-xs">
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30">Teaching</span>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30">Communication</span>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30">Patience</span>
            </div>
          </div>
        </div>
        
        <form className="glass-card p-6 sm:p-8 space-y-6">
          <h2 className="text-lg font-bold text-white mb-4 border-b border-slate-800 pb-2">Apply for This Role</h2>
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Your Skills (comma-separated)</label>
            <input className="input-field" placeholder="e.g., Teaching, Hindi Speaking, Communication" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Message to NGO (optional)</label>
            <textarea className="input-field min-h-[100px]" placeholder="Tell them why you'd like to volunteer and any relevant experience..." />
          </div>
          <button type="button" onClick={() => alert('Application submitted successfully!')} className="btn-primary w-full">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}
