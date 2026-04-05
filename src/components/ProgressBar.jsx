export default function ProgressBar({ value, max, className = '' }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const color = pct >= 75 ? 'from-green-500 to-emerald-400'
    : pct >= 50 ? 'from-yellow-500 to-amber-400'
    : 'from-blue-500 to-blue-400';

  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-xs font-semibold text-white">{pct}% funded</span>
        <span className="text-xs text-slate-400">Goal: ₹{max.toLocaleString('en-IN')}</span>
      </div>
      <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
