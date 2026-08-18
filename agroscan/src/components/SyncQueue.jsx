export default function SyncQueue({ items, isOnline }) {
  if (!items.length) return null;

  return (
    <div style={{ marginTop: 20 }}>
      <h4 style={{ marginBottom: 4 }}>
        Pending Sync ({items.length}) — {isOnline ? 'syncing…' : 'waiting for connection'}
      </h4>
      {items.map((item) => (
        <div className="queue-item" key={item.id}>
          <span>{item.label}</span>
          <span>{item.synced ? '✅ synced' : '⏳ queued'}</span>
        </div>
      ))}
    </div>
  );
}
