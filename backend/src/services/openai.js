// Placeholder OpenAI service. If OPENAI_API_KEY is set, this will attempt a request.
// By default this returns a mocked itinerary for local testing.

const dotenv = require('dotenv');
dotenv.config();

async function generateItinerary(input) {
  const { origin, start_date, end_date, budget, interests, pois } = input;

  // If there's no API key, return a mocked itinerary
  if (!process.env.OPENAI_API_KEY) {
    return {
      trip_name: `Quick trip from ${origin || 'your city'}`,
      summary: 'Mock itinerary — set OPENAI_API_KEY in .env to enable real generation.',
      days: [
        {
          date: start_date || '2025-11-01',
          items: pois.map((p, i) => ({
            time: `${9 + i}:00`,
            name: p.name,
            type: p.tags[0] || 'sight',
            location: { lat: p.lat, lon: p.lon },
            description: 'A short visit (mock).',
            cost_estimate: p.typical_cost,
            travel_from_prev_minutes: i === 0 ? 0 : 12,
            travel_mode: i === 0 ? 'walk' : 'bus',
            alternative: 'Skip or replace with nearby free option.'
          })),
          daily_budget_estimate: budget || 500
        }
      ],
      totals: { estimated_total_cost: 500, total_travel_minutes: 60 }
    };
  }

  // TODO: Integrate with OpenAI SDK for real generation.
  // Keep this section for you to fill in with openai.chat.completions or client.chat.create

  return { error: 'OpenAI integration not implemented in this scaffold. See README.' };
}

module.exports = { generateItinerary };
