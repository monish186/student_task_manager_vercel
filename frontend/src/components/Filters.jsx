const OPTIONS = {
  status: ['All', 'Pending', 'Completed'],
  priority: ['All', 'Low', 'Medium', 'High'],
};

export default function Filters({ filters, onChange }) {
  return (
    <div className="filters">
      {Object.entries(OPTIONS).map(([name, values]) => (
        <label key={name}>
          {name === 'status' ? 'Status' : 'Priority'}
          <select value={filters[name]} onChange={(e) => onChange({ ...filters, [name]: e.target.value })}>
            {values.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}
