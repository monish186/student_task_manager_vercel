export default function Stats({ tasks }) {
  const completed = tasks.filter((t) => t.status === 'Completed').length;
  const items = [
    ['Total', tasks.length, 'total'],
    ['Pending', tasks.length - completed, 'pending'],
    ['Completed', completed, 'completed'],
  ];

  return (
    <div className="stats">
      {items.map(([label, count, type]) => (
        <div key={type} className={`stat ${type}`}>
          <strong>{count}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
