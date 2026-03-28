import React, { useState } from 'react';
import axios from 'axios';
import Itinerary from './components/Itinerary';

export default function App() {
  const [form, setForm] = useState({
    origin: '',
    start_date: '',
    end_date: '',
    budget: '',
    interests: ''
  });

  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function generate() {
    if (!form.origin || !form.start_date || !form.end_date || !form.budget) {
      setError('Please fill all required fields');
      setItinerary(null);
      return;
    }

    setLoading(true);
    setError('');
    setItinerary(null);

    try {
      const resp = await axios.post('http://localhost:4000/generate', {
        origin: form.origin,
        start_date: form.start_date,
        end_date: form.end_date,
        budget: Number(form.budget),
        interests: form.interests
          ? form.interests.split(',').map(s => s.trim())
          : []
      });

      if (resp.data && resp.data.itinerary) {
        setItinerary(resp.data.itinerary);
      } else {
        setError('Invalid response from server');
      }
    } catch (err) {
      setError('Failed to generate itinerary');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>AI Travel Planner (Student MVP)</h1>

      <div className="form">
        <input
          placeholder="Origin"
          value={form.origin}
          onChange={e => setForm({ ...form, origin: e.target.value })}
        />

        <input
          type="date"
          value={form.start_date}
          onChange={e => setForm({ ...form, start_date: e.target.value })}
        />

        <input
          type="date"
          value={form.end_date}
          onChange={e => setForm({ ...form, end_date: e.target.value })}
        />

        <input
          type="number"
          placeholder="Budget"
          value={form.budget}
          onChange={e => setForm({ ...form, budget: e.target.value })}
        />

        <input
          placeholder="Interests (comma separated)"
          value={form.interests}
          onChange={e => setForm({ ...form, interests: e.target.value })}
        />

        <button type="button" onClick={generate} disabled={loading}>
          {loading ? 'Generating...' : 'Generate Itinerary'}
        </button>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {itinerary && <Itinerary data={itinerary} />}
    </div>
  );
}
