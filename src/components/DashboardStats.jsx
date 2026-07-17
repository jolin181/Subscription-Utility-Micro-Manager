export default function DashboardStats({ monthlyBurn, annualBurn }) {
  const formatMoney = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount || 0);
  };

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      <div className="relative z-10">
        <h2 className="text-xl font-bold text-white mb-6">Burn Rate</h2>
        
        <div className="space-y-6">
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <h3 className="text-white/70 text-sm font-medium uppercase tracking-wider mb-1">
              Monthly Total
            </h3>
            <p className="text-4xl font-bold text-white tracking-tight">
              {formatMoney(monthlyBurn)}
            </p>
          </div>

          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <h3 className="text-white/70 text-sm font-medium uppercase tracking-wider mb-1">
              Annual Total
            </h3>
            <p className="text-3xl font-bold text-white/90 tracking-tight">
              {formatMoney(annualBurn)}
            </p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10">
          <p className="text-xs text-white/50 leading-relaxed">
            * Burn rate excludes active free trials. Monthly total includes annualized costs divided by 12. Annual total includes monthly costs multiplied by 12.
          </p>
        </div>
      </div>
    </div>
  );
}
