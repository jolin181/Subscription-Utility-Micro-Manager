import { PlusCircle } from "lucide-react";

export default function EmptyState({ onAdd }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center h-full min-h-[400px] bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-20 h-20 bg-indigo-500/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(99,102,241,0.5)]">
          <PlusCircle className="w-10 h-10 text-indigo-300" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">No Subscriptions Yet</h3>
        <p className="text-white/70 max-w-sm mb-8">
          Keep track of your monthly and yearly expenses. Add your first subscription to get started.
        </p>
        <button
          onClick={onAdd}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-indigo-500/50 hover:scale-105 active:scale-95"
        >
          <PlusCircle className="w-5 h-5" />
          Add Subscription
        </button>
      </div>
    </div>
  );
}
