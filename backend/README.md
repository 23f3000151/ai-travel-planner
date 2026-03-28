# Backend (Express)

This backend exposes a single endpoint:

`POST /generate` — generate an itinerary.
Body:
```json
{
  "origin": "Bengaluru",
  "start_date": "2025-11-01",
  "end_date": "2025-11-02",
  "budget": 1000,
  "interests": ["museum","food"]
}
```

The service currently uses a mocked POI fetch. Replace `src/services/poi.js` with a real API client and implement OpenAI integration in `src/services/openai.js`.
