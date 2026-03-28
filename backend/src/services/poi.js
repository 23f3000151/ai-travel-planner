// Mock POI service. Replace with OpenTripMap / Foursquare / Google Places integration.
function fetchMockPOIs(origin, interests) {
  // return a small set of POIs near a hypothetical city
  return [
    { id: 1, name: "City Museum", lat: 12.9716, lon: 77.5946, tags: ["museum","culture"], typical_cost: 50 },
    { id: 2, name: "Central Park", lat: 12.9722, lon: 77.5950, tags: ["park","nature"], typical_cost: 0 },
    { id: 3, name: "Student Hostel District", lat: 12.9730, lon: 77.5930, tags: ["food","budget"], typical_cost: 150 }
  ];
}

module.exports = { fetchMockPOIs };
