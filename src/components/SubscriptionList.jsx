import SubscriptionCard from './SubscriptionCard';
import EmptyState from './EmptyState';

export default function SubscriptionList({ subscriptions, onEdit, onDelete, onAdd }) {
  if (!subscriptions || subscriptions.length === 0) {
    return <EmptyState onAdd={onAdd} />;
  }

  return (
    <div className="space-y-4">
      {subscriptions.map((sub) => (
        <SubscriptionCard 
          key={sub.id} 
          sub={sub} 
          onEdit={onEdit} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
}
