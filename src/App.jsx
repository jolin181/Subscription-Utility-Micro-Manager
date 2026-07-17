import { useState, useMemo } from 'react';
import { addMonths, addYears, isBefore, startOfDay, parseISO } from 'date-fns';
import { Plus } from 'lucide-react';
import DashboardStats from './components/DashboardStats';
import SubscriptionList from './components/SubscriptionList';
import SubscriptionModal from './components/SubscriptionModal';

function App() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSub, setEditingSub] = useState(null);

  // Derive rolled dates, sorted list, and burn rates in a single useMemo
  // to avoid unnecessary re-calculations.
  const { sortedSubscriptions, monthlyBurn, annualBurn } = useMemo(() => {
    let mBurn = 0;
    let aBurn = 0;
    const today = startOfDay(new Date());

    const rolledSubs = subscriptions.map(sub => {
      let currentBillingDate = parseISO(sub.nextBillingDate);
      
      // Roll forward if date is in the past
      while (isBefore(currentBillingDate, today)) {
        if (sub.cycle === 'monthly') {
          currentBillingDate = addMonths(currentBillingDate, 1);
        } else {
          currentBillingDate = addYears(currentBillingDate, 1);
        }
      }

      // Calculate burn rates (excluding trials)
      if (!sub.isFreeTrial) {
        if (sub.cycle === 'monthly') {
          mBurn += sub.cost;
          aBurn += sub.cost * 12;
        } else {
          mBurn += sub.cost / 12;
          aBurn += sub.cost;
        }
      }

      return {
        ...sub,
        rolledNextBillingDate: currentBillingDate.toISOString(),
      };
    });

    // Sort ascending by rolled date
    rolledSubs.sort((a, b) => {
      return new Date(a.rolledNextBillingDate).getTime() - new Date(b.rolledNextBillingDate).getTime();
    });

    return {
      sortedSubscriptions: rolledSubs,
      monthlyBurn: mBurn,
      annualBurn: aBurn
    };
  }, [subscriptions]);

  const handleAddSub = () => {
    setEditingSub(null);
    setIsModalOpen(true);
  };

  const handleEditSub = (sub) => {
    setEditingSub(sub);
    setIsModalOpen(true);
  };

  const handleDeleteSub = (id) => {
    setSubscriptions(prev => prev.filter(sub => sub.id !== id));
  };

  const handleSaveSub = (newSub) => {
    setSubscriptions(prev => {
      const exists = prev.find(s => s.id === newSub.id);
      if (exists) {
        return prev.map(s => s.id === newSub.id ? newSub : s);
      }
      return [...prev, newSub];
    });
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Subscription Manager
            </h1>
            <p className="text-white/70 mt-1">
              Track your burn rate and never miss a renewal again.
            </p>
          </div>
          
          <button
            onClick={handleAddSub}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-slate-100 text-slate-900 font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:scale-105 active:scale-95"
          >
            <Plus className="w-5 h-5" />
            Add Subscription
          </button>
        </header>

        {/* Main Content */}
        <main className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 items-start">
          
          {/* Left Column: Stats */}
          <div className="sticky top-8">
            <DashboardStats 
              monthlyBurn={monthlyBurn} 
              annualBurn={annualBurn} 
            />
          </div>

          {/* Right Column: List */}
          <div className="min-h-[400px]">
            <SubscriptionList 
              subscriptions={sortedSubscriptions} 
              onEdit={handleEditSub}
              onDelete={handleDeleteSub}
              onAdd={handleAddSub}
            />
          </div>

        </main>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <SubscriptionModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveSub}
          editingSub={editingSub}
        />
      )}
    </div>
  );
}

export default App;
