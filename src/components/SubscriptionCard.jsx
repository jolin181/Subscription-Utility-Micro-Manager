import { useState, useEffect } from 'react';
import { differenceInCalendarDays, parseISO } from 'date-fns';
import { Pencil, Trash2, Check } from 'lucide-react';

export default function SubscriptionCard({ sub, onEdit, onDelete }) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  
  useEffect(() => {
    let timeout;
    if (isConfirmingDelete) {
      timeout = setTimeout(() => {
        setIsConfirmingDelete(false);
      }, 3000);
    }
    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [isConfirmingDelete]);

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    if (isConfirmingDelete) {
      onDelete(sub.id);
    } else {
      setIsConfirmingDelete(true);
    }
  };

  const handleCancelConfirm = () => {
    if (isConfirmingDelete) {
      setIsConfirmingDelete(false);
    }
  };

  const formatMoney = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount || 0);
  };

  // parsed rolled date from the derived state
  const nextDate = parseISO(sub.rolledNextBillingDate || sub.nextBillingDate);
  const daysUntilDue = differenceInCalendarDays(nextDate, new Date());
  
  const isDueSoon = daysUntilDue >= 0 && daysUntilDue <= 3;

  return (
    <div 
      onClick={handleCancelConfirm}
      className={`relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-5 transition-all
        ${isDueSoon ? 'ring-2 ring-orange-400/50 animate-pulse' : 'hover:bg-white/20'}`}
    >
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h3 className="text-lg font-bold text-white truncate max-w-[200px] sm:max-w-xs">{sub.name}</h3>
            {sub.isFreeTrial && (
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
                Trial
              </span>
            )}
            {isDueSoon && (
              <span className="px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 text-xs font-semibold border border-orange-500/30">
                Due Soon
              </span>
            )}
          </div>
          <div className="text-sm text-white/70">
            {sub.cycle === 'monthly' ? 'Monthly' : 'Yearly'} • Renews: {nextDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
            {daysUntilDue === 0 ? ' (Today)' : daysUntilDue > 0 ? ` (in ${daysUntilDue} days)` : ''}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xl font-bold text-white">
              {formatMoney(sub.cost)}
            </div>
            <div className="text-xs text-white/50">
              /{sub.cycle === 'monthly' ? 'mo' : 'yr'}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 ml-4">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(sub);
              }}
              aria-label="Edit subscription"
              className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              onClick={handleDeleteClick}
              aria-label={isConfirmingDelete ? "Confirm delete subscription" : "Delete subscription"}
              className={`p-2 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 ${
                isConfirmingDelete 
                  ? 'bg-red-500 text-white hover:bg-red-600' 
                  : 'text-white/70 hover:text-red-300 hover:bg-white/10'
              }`}
            >
              {isConfirmingDelete ? <Check className="w-4 h-4" /> : <Trash2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
