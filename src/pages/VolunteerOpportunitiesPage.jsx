import { Link } from 'react-router-dom';
import { MapPin, Clock, Users, ArrowRight, HeartHandshake } from 'lucide-react';

const opportunities = [
  { id: 'vol-1', role: 'Teaching Assistant', ngo: 'Hope Foundation', location: 'Mumbai', hours: '4 hours/week', applicants: 12 },
  { id: 'vol-2', role: 'Medical Camp Volunteer', ngo: 'HealthFirst', location: 'Delhi', hours: 'Weekend specific', applicants: 45 },
  { id: 'vol-3', role: 'Food Bank Distributor', ngo: 'Annadaan Trust', location: 'New Delhi', hours: '8 hours/week', applicants: 8 },
  { id: 'vol-4', role: 'Animal Shelter Helper', ngo: 'PawCare India', location: 'Hyderabad', hours: 'Flexible', applicants: 23 },
];

export default function VolunteerOpportunitiesPage() {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 text-sm font-semibold mb-4">
            <HeartHandshake className="w-4 h-4" /> Give Your Time
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
            Open <span className="text-gradient">Volunteer</span> Roles
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Find an opportunity near you. Your time is the most valuable donation you can make to a cause.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.map(opp => (
            <div key={opp.id} className="glass-card p-6 flex flex-col group hover:border-slate-500 transition-colors">
              <h3 className="text-xl font-bold text-white mb-1">{opp.role}</h3>
              <p className="text-sm font-semibold text-blue-400 mb-4">{opp.ngo}</p>
              
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <MapPin className="w-4 h-4 text-slate-500" /> {opp.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Clock className="w-4 h-4 text-slate-500" /> {opp.hours}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Users className="w-4 h-4 text-slate-500" /> {opp.applicants} applied recently
                </div>
              </div>
              
              <div className="mt-auto pt-4 border-t border-slate-800">
                <Link to={`/volunteer-apply`} className="flex items-center justify-between text-blue-400 font-semibold group-hover:text-blue-300 transition-colors">
                  Apply Now <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
