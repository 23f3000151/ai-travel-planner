export default function Itinerary({ data }) {
  if (!data) return null;

  return (
    <div className="itinerary">
      <h2>{data.trip_name || 'Your Trip'}</h2>

      {(data.days || []).map((day, i) => (
        <div key={i}>
          <h3>{day.date || 'Day'}</h3>
          <ul>
            {(day.items || []).map((it, idx) => (
              <li key={idx}>
                {it.name || 'Place'} — {it.cost_estimate || ''}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
