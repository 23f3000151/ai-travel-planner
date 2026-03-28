const express = require('express');
const router = express.Router();
const poiService = require('../services/poi');
const openaiService = require('../services/openai');

// POST /generate
// body: { origin, start_date, end_date, budget, interests }
router.post('/', async (req, res) => {
  try {
    const { origin, start_date, end_date, budget, interests } = req.body;
    // 1. fetch candidate POIs (mocked)
    const pois = poiService.fetchMockPOIs(origin, interests);

    // 2. build prompt and call OpenAI (mocked or real depending on env)
    const promptInput = { origin, start_date, end_date, budget, interests, pois };
    const itinerary = await openaiService.generateItinerary(promptInput);

    res.json({ success: true, itinerary });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
