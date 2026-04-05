import { Users, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProgressBar from './ProgressBar';

const categoryColors = {
  Medical: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  Disaster: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Food: 'bg-green-500/20 text-green-400 border-green-500/30',
  Relief: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  Education: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
};

export default function EmergencyCard({ caseData }) {
  const { title, category, urgent, imageUrl, amountRaised, goal, donorCount, description } = caseData;
  const catStyle = categoryColors[category] || 'bg-slate-700 text-slate-300 border-slate-600';

  return (
    <div className="glass-card overflow-hidden group hover:border-slate-600 transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img src={imageUrl} alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {urgent && (
            <span className="badge-urgent">
              <AlertCircle className="w-3 h-3" /> URGENT
            </span>
          )}
          <span className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full border ${catStyle}`}>
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <h3 className="font-bold text-white text-sm leading-snug line-clamp-2 group-hover:text-blue-300 transition-colors">
          {title}
        </h3>
        <p className="text-xs text-slate-400 line-clamp-2">{description}</p>

        <ProgressBar value={amountRaised} max={goal} />

        <div className="flex items-center justify-between pt-1">
          <div>
            <p className="text-lg font-bold text-white">₹{amountRaised.toLocaleString('en-IN')}</p>
            <p className="text-xs text-slate-400">raised of ₹{goal.toLocaleString('en-IN')}</p>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <Users className="w-4 h-4" />
            <span className="text-sm font-semibold text-white">{donorCount}</span>
            <span className="text-xs">donors</span>
          </div>
        </div>

        <Link to={`/emergency/${caseData.id}`} className="flex items-center justify-center w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40">
          Donate Now
        </Link>
      </div>
    </div>
  );
}
