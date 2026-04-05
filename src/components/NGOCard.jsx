import { CheckCircle, Star, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const categoryColors = {
  Medical: 'bg-pink-500/15 text-pink-400',
  Education: 'bg-cyan-500/15 text-cyan-400',
  'Food Security': 'bg-green-500/15 text-green-400',
  'Disaster Relief': 'bg-orange-500/15 text-orange-400',
  'Women Empowerment': 'bg-purple-500/15 text-purple-400',
  'Animal Welfare': 'bg-yellow-500/15 text-yellow-400',
};

const initialsColors = [
  'bg-blue-600', 'bg-purple-600', 'bg-emerald-600',
  'bg-orange-600', 'bg-pink-600', 'bg-cyan-600'
];

export default function NGOCard({ ngo, index = 0 }) {
  const { name, logoInitials, category, address, status, rating, reviewCount } = ngo;
  const catStyle = categoryColors[category] || 'bg-slate-700 text-slate-300';
  const bgColor = initialsColors[index % initialsColors.length];

  return (
    <div className="glass-card p-5 group hover:border-slate-600 transition-all duration-300 hover:-translate-y-1">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 ${bgColor} rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-lg`}>
            {logoInitials}
          </div>
          <div>
            <h3 className="font-bold text-white text-sm leading-tight group-hover:text-blue-300 transition-colors">
              {name}
            </h3>
            <span className={`inline-block mt-1 px-2 py-0.5 text-xs font-medium rounded-full ${catStyle}`}>
              {category}
            </span>
          </div>
        </div>
        {status === 'verified' && (
          <span className="badge-verified flex-shrink-0">
            <CheckCircle className="w-3 h-3" /> Verified
          </span>
        )}
      </div>

      {/* Location */}
      <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-4">
        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
        <span className="line-clamp-1">{address}</span>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-2 mb-4">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'}`} />
          ))}
        </div>
        <span className="text-sm font-bold text-white">{rating}</span>
        <span className="text-xs text-slate-500">({reviewCount} reviews)</span>
      </div>

      <Link to={`/ngos/${ngo.id}`}
        className="flex items-center justify-center gap-2 w-full py-2 border border-white/10 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all">
        View NGO <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
