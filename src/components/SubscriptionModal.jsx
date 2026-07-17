import { useState, useEffect, useRef } from 'react';
import { Film, Cloud, Music, Code, Dumbbell, X } from 'lucide-react';

const QUICK_CHIPS = [
  { name: 'Netflix', icon: Film, color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  { name: 'AWS', icon: Cloud, color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
  { name: 'Spotify', icon: Music, color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  { name: 'LeetCode', icon: Code, color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
  { name: 'Gym', icon: Dumbbell, color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
];

export default function SubscriptionModal({ isOpen, onClose, onSave, editingSub }) {
  const [formData, setFormData] = useState({
    name: '',
    cost: '',
    cycle: 'monthly',
    nextBillingDate: '',
    isFreeTrial: false,
  });
  const [errors, setErrors] = useState({});
  const [isVisible, setIsVisible] = useState(false);
  const [isRendered, setIsRendered] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      if (editingSub) {
        setFormData({
          ...editingSub,
          cost: editingSub.cost.toString(),
        });
      } else {
        setFormData({
          name: '',
          cost: '',
          cycle: 'monthly',
          nextBillingDate: new Date().toISOString().split('T')[0],
          isFreeTrial: false,
        });
      }
      setErrors({});
      // Trigger animation
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsVisible(true));
      });
    } else {
      setIsVisible(false);
      const timer = setTimeout(() => setIsRendered(false), 200); // Wait for transition
      return () => clearTimeout(timer);
    }
  }, [isOpen, editingSub]);

  // Trap focus and close on Esc
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      
      if (e.key === 'Tab') {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleChipClick = (name) => {
    setFormData(prev => ({ ...prev, name }));
    if (errors.name) {
      setErrors(prev => ({ ...prev, name: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    const costNum = parseFloat(formData.cost);
    if (isNaN(costNum) || costNum <= 0) newErrors.cost = 'Cost must be greater than $0';
    if (!formData.nextBillingDate) newErrors.nextBillingDate = 'Billing date is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      ...formData,
      id: editingSub ? editingSub.id : crypto.randomUUID(),
      cost: parseFloat(formData.cost)
    });
    onClose();
  };

  if (!isRendered) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      
      {/* Modal */}
      <div 
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        className={`relative w-full max-w-md bg-slate-800/90 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl overflow-hidden transition-all duration-200 transform ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <div className="absolute inset-0 bg-white/5 pointer-events-none" />
        
        <div className="relative z-10">
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="text-xl font-bold text-white">
              {editingSub ? 'Edit Subscription' : 'Add Subscription'}
            </h2>
            <button 
              onClick={onClose}
              className="p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {!editingSub && (
              <div>
                <label className="block text-sm font-medium text-white/70 mb-3">
                  Quick Select
                </label>
                <div className="flex flex-wrap gap-2">
                  {QUICK_CHIPS.map((chip) => {
                    const Icon = chip.icon;
                    return (
                      <button
                        key={chip.name}
                        type="button"
                        onClick={() => handleChipClick(chip.name)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border transition-colors hover:brightness-110 ${chip.color}`}
                      >
                        <Icon className="w-4 h-4" />
                        {chip.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-white/70 mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="e.g., Netflix"
              />
              {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="cost" className="block text-sm font-medium text-white/70 mb-1">
                  Cost
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-white/50">$</span>
                  </div>
                  <input
                    type="number"
                    id="cost"
                    name="cost"
                    value={formData.cost}
                    onChange={handleChange}
                    step="0.01"
                    min="0"
                    className="w-full bg-black/20 border border-white/10 rounded-xl pl-8 pr-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    placeholder="0.00"
                  />
                </div>
                {errors.cost && <p className="mt-1 text-sm text-red-400">{errors.cost}</p>}
              </div>

              <div>
                <label htmlFor="cycle" className="block text-sm font-medium text-white/70 mb-1">
                  Cycle
                </label>
                <select
                  id="cycle"
                  name="cycle"
                  value={formData.cycle}
                  onChange={handleChange}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none"
                >
                  <option value="monthly" className="bg-slate-800 text-white">Monthly</option>
                  <option value="yearly" className="bg-slate-800 text-white">Yearly</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="nextBillingDate" className="block text-sm font-medium text-white/70 mb-1">
                Next Billing Date
              </label>
              <input
                type="date"
                id="nextBillingDate"
                name="nextBillingDate"
                value={formData.nextBillingDate}
                onChange={handleChange}
                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all [color-scheme:dark]"
              />
              {errors.nextBillingDate && <p className="mt-1 text-sm text-red-400">{errors.nextBillingDate}</p>}
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="isFreeTrial"
                name="isFreeTrial"
                checked={formData.isFreeTrial}
                onChange={handleChange}
                className="w-5 h-5 rounded border-white/20 bg-black/20 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-slate-800 transition-all"
              />
              <label htmlFor="isFreeTrial" className="ml-3 block text-sm font-medium text-white/90">
                This is currently a free trial
              </label>
            </div>

            <div className="pt-4 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-indigo-500/50"
              >
                {editingSub ? 'Save Changes' : 'Add Subscription'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
