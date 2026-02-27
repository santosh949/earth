import createGlobe from 'https://cdn.jsdelivr.net/npm/cobe@0.6.5/+esm';

/* ============================================
   Earth Explorer — Main Application Logic
   ============================================ */

// ─── Stars Background ───
(function createStars() {
    const container = document.getElementById('stars');
    const count = 200;
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = star.style.height = (Math.random() * 2 + 0.5) + 'px';
        star.style.setProperty('--dur', (Math.random() * 3 + 2) + 's');
        star.style.animationDelay = (Math.random() * 5) + 's';
        container.appendChild(star);
    }
})();

// ─── City / Location Database ───
const locationDatabase = {
    // Major World Cities
    "paris": { lat: 48.8566, lon: 2.3522, name: "Paris, France" },
    "london": { lat: 51.5074, lon: -0.1278, name: "London, United Kingdom" },
    "new york": { lat: 40.7128, lon: -74.0060, name: "New York, USA" },
    "new york city": { lat: 40.7128, lon: -74.0060, name: "New York City, USA" },
    "nyc": { lat: 40.7128, lon: -74.0060, name: "New York City, USA" },
    "tokyo": { lat: 35.6762, lon: 139.6503, name: "Tokyo, Japan" },
    "sydney": { lat: -33.8688, lon: 151.2093, name: "Sydney, Australia" },
    "dubai": { lat: 25.2048, lon: 55.2708, name: "Dubai, UAE" },
    "singapore": { lat: 1.3521, lon: 103.8198, name: "Singapore" },
    "hong kong": { lat: 22.3193, lon: 114.1694, name: "Hong Kong, China" },
    "los angeles": { lat: 34.0522, lon: -118.2437, name: "Los Angeles, USA" },
    "la": { lat: 34.0522, lon: -118.2437, name: "Los Angeles, USA" },
    "chicago": { lat: 41.8781, lon: -87.6298, name: "Chicago, USA" },
    "toronto": { lat: 43.6532, lon: -79.3832, name: "Toronto, Canada" },
    "vancouver": { lat: 49.2827, lon: -123.1207, name: "Vancouver, Canada" },
    "mexico city": { lat: 19.4326, lon: -99.1332, name: "Mexico City, Mexico" },
    "sao paulo": { lat: -23.5505, lon: -46.6333, name: "São Paulo, Brazil" },
    "rio de janeiro": { lat: -22.9068, lon: -43.1729, name: "Rio de Janeiro, Brazil" },
    "rio": { lat: -22.9068, lon: -43.1729, name: "Rio de Janeiro, Brazil" },
    "buenos aires": { lat: -34.6037, lon: -58.3816, name: "Buenos Aires, Argentina" },
    "berlin": { lat: 52.5200, lon: 13.4050, name: "Berlin, Germany" },
    "rome": { lat: 41.9028, lon: 12.4964, name: "Rome, Italy" },
    "madrid": { lat: 40.4168, lon: -3.7038, name: "Madrid, Spain" },
    "barcelona": { lat: 41.3874, lon: 2.1686, name: "Barcelona, Spain" },
    "amsterdam": { lat: 52.3676, lon: 4.9041, name: "Amsterdam, Netherlands" },
    "vienna": { lat: 48.2082, lon: 16.3738, name: "Vienna, Austria" },
    "prague": { lat: 50.0755, lon: 14.4378, name: "Prague, Czech Republic" },
    "istanbul": { lat: 41.0082, lon: 28.9784, name: "Istanbul, Turkey" },
    "moscow": { lat: 55.7558, lon: 37.6173, name: "Moscow, Russia" },
    "mumbai": { lat: 19.0760, lon: 72.8777, name: "Mumbai, India" },
    "delhi": { lat: 28.7041, lon: 77.1025, name: "Delhi, India" },
    "new delhi": { lat: 28.6139, lon: 77.2090, name: "New Delhi, India" },
    "bangalore": { lat: 12.9716, lon: 77.5946, name: "Bangalore, India" },
    "bengaluru": { lat: 12.9716, lon: 77.5946, name: "Bengaluru, India" },
    "chennai": { lat: 13.0827, lon: 80.2707, name: "Chennai, India" },
    "hyderabad": { lat: 17.3850, lon: 78.4867, name: "Hyderabad, India" },
    "kolkata": { lat: 22.5726, lon: 88.3639, name: "Kolkata, India" },
    "bangkok": { lat: 13.7563, lon: 100.5018, name: "Bangkok, Thailand" },
    "seoul": { lat: 37.5665, lon: 126.9780, name: "Seoul, South Korea" },
    "beijing": { lat: 39.9042, lon: 116.4074, name: "Beijing, China" },
    "shanghai": { lat: 31.2304, lon: 121.4737, name: "Shanghai, China" },
    "cairo": { lat: 30.0444, lon: 31.2357, name: "Cairo, Egypt" },
    "cape town": { lat: -33.9249, lon: 18.4241, name: "Cape Town, South Africa" },
    "nairobi": { lat: -1.2921, lon: 36.8219, name: "Nairobi, Kenya" },
    "lagos": { lat: 6.5244, lon: 3.3792, name: "Lagos, Nigeria" },
    "casablanca": { lat: 33.5731, lon: -7.5898, name: "Casablanca, Morocco" },
    "athens": { lat: 37.9838, lon: 23.7275, name: "Athens, Greece" },
    "lisbon": { lat: 38.7223, lon: -9.1393, name: "Lisbon, Portugal" },
    "zurich": { lat: 47.3769, lon: 8.5417, name: "Zurich, Switzerland" },
    "geneva": { lat: 46.2044, lon: 6.1432, name: "Geneva, Switzerland" },
    "oslo": { lat: 59.9139, lon: 10.7522, name: "Oslo, Norway" },
    "stockholm": { lat: 59.3293, lon: 18.0686, name: "Stockholm, Sweden" },
    "copenhagen": { lat: 55.6761, lon: 12.5683, name: "Copenhagen, Denmark" },
    "helsinki": { lat: 60.1699, lon: 24.9384, name: "Helsinki, Finland" },
    "dublin": { lat: 53.3498, lon: -6.2603, name: "Dublin, Ireland" },
    "edinburgh": { lat: 55.9533, lon: -3.1883, name: "Edinburgh, Scotland" },
    "warsaw": { lat: 52.2297, lon: 21.0122, name: "Warsaw, Poland" },
    "budapest": { lat: 47.4979, lon: 19.0402, name: "Budapest, Hungary" },
    "san francisco": { lat: 37.7749, lon: -122.4194, name: "San Francisco, USA" },
    "seattle": { lat: 47.6062, lon: -122.3321, name: "Seattle, USA" },
    "miami": { lat: 25.7617, lon: -80.1918, name: "Miami, USA" },
    "boston": { lat: 42.3601, lon: -71.0589, name: "Boston, USA" },
    "washington": { lat: 38.9072, lon: -77.0369, name: "Washington D.C., USA" },
    "washington dc": { lat: 38.9072, lon: -77.0369, name: "Washington D.C., USA" },
    "denver": { lat: 39.7392, lon: -104.9903, name: "Denver, USA" },
    "dallas": { lat: 32.7767, lon: -96.7970, name: "Dallas, USA" },
    "houston": { lat: 29.7604, lon: -95.3698, name: "Houston, USA" },
    "atlanta": { lat: 33.7490, lon: -84.3880, name: "Atlanta, USA" },
    "las vegas": { lat: 36.1699, lon: -115.1398, name: "Las Vegas, USA" },
    "honolulu": { lat: 21.3069, lon: -157.8583, name: "Honolulu, Hawaii" },
    "hawaii": { lat: 21.3069, lon: -157.8583, name: "Hawaii, USA" },
    "anchorage": { lat: 61.2181, lon: -149.9003, name: "Anchorage, Alaska" },
    "alaska": { lat: 64.2008, lon: -152.4937, name: "Alaska, USA" },
    "lima": { lat: -12.0464, lon: -77.0428, name: "Lima, Peru" },
    "bogota": { lat: 4.7110, lon: -74.0721, name: "Bogotá, Colombia" },
    "santiago": { lat: -33.4489, lon: -70.6693, name: "Santiago, Chile" },
    "havana": { lat: 23.1136, lon: -82.3666, name: "Havana, Cuba" },
    "kingston": { lat: 18.0179, lon: -76.8099, name: "Kingston, Jamaica" },
    "melbourne": { lat: -37.8136, lon: 144.9631, name: "Melbourne, Australia" },
    "auckland": { lat: -36.8485, lon: 174.7633, name: "Auckland, New Zealand" },
    "wellington": { lat: -41.2865, lon: 174.7762, name: "Wellington, New Zealand" },
    "kuala lumpur": { lat: 3.1390, lon: 101.6869, name: "Kuala Lumpur, Malaysia" },
    "jakarta": { lat: -6.2088, lon: 106.8456, name: "Jakarta, Indonesia" },
    "manila": { lat: 14.5995, lon: 120.9842, name: "Manila, Philippines" },
    "hanoi": { lat: 21.0278, lon: 105.8342, name: "Hanoi, Vietnam" },
    "taipei": { lat: 25.0330, lon: 121.5654, name: "Taipei, Taiwan" },
    "riyadh": { lat: 24.7136, lon: 46.6753, name: "Riyadh, Saudi Arabia" },
    "doha": { lat: 25.2854, lon: 51.5310, name: "Doha, Qatar" },
    "tehran": { lat: 35.6892, lon: 51.3890, name: "Tehran, Iran" },
    "karachi": { lat: 24.8607, lon: 67.0011, name: "Karachi, Pakistan" },
    "islamabad": { lat: 33.6844, lon: 73.0479, name: "Islamabad, Pakistan" },
    "dhaka": { lat: 23.8103, lon: 90.4125, name: "Dhaka, Bangladesh" },
    "kathmandu": { lat: 27.7172, lon: 85.3240, name: "Kathmandu, Nepal" },

    // Landmarks
    "taj mahal": { lat: 27.1751, lon: 78.0421, name: "Taj Mahal, Agra, India" },
    "eiffel tower": { lat: 48.8584, lon: 2.2945, name: "Eiffel Tower, Paris" },
    "statue of liberty": { lat: 40.6892, lon: -74.0445, name: "Statue of Liberty, New York" },
    "great wall": { lat: 40.4319, lon: 116.5704, name: "Great Wall of China" },
    "great wall of china": { lat: 40.4319, lon: 116.5704, name: "Great Wall of China" },
    "colosseum": { lat: 41.8902, lon: 12.4922, name: "Colosseum, Rome" },
    "machu picchu": { lat: -13.1631, lon: -72.5450, name: "Machu Picchu, Peru" },
    "pyramids": { lat: 29.9792, lon: 31.1342, name: "Pyramids of Giza, Egypt" },
    "giza": { lat: 29.9792, lon: 31.1342, name: "Pyramids of Giza, Egypt" },
    "christ the redeemer": { lat: -22.9519, lon: -43.2105, name: "Christ the Redeemer, Rio" },
    "big ben": { lat: 51.5007, lon: -0.1246, name: "Big Ben, London" },
    "mount everest": { lat: 27.9881, lon: 86.9250, name: "Mount Everest, Nepal" },
    "everest": { lat: 27.9881, lon: 86.9250, name: "Mount Everest, Nepal" },
    "mount fuji": { lat: 35.3606, lon: 138.7274, name: "Mount Fuji, Japan" },
    "grand canyon": { lat: 36.1069, lon: -112.1129, name: "Grand Canyon, USA" },
    "niagara falls": { lat: 43.0896, lon: -79.0849, name: "Niagara Falls, USA/Canada" },
    "stonehenge": { lat: 51.1789, lon: -1.8262, name: "Stonehenge, England" },
    "petra": { lat: 30.3285, lon: 35.4444, name: "Petra, Jordan" },
    "angkor wat": { lat: 13.4125, lon: 103.8670, name: "Angkor Wat, Cambodia" },
    "burj khalifa": { lat: 25.1972, lon: 55.2744, name: "Burj Khalifa, Dubai" },
    "golden gate": { lat: 37.8199, lon: -122.4783, name: "Golden Gate Bridge, San Francisco" },
    "golden gate bridge": { lat: 37.8199, lon: -122.4783, name: "Golden Gate Bridge, San Francisco" },
    "hollywood": { lat: 34.0928, lon: -118.3287, name: "Hollywood, Los Angeles" },
    "times square": { lat: 40.7580, lon: -73.9855, name: "Times Square, New York" },
    "central park": { lat: 40.7829, lon: -73.9654, name: "Central Park, New York" },
    "kremlin": { lat: 55.7520, lon: 37.6175, name: "The Kremlin, Moscow" },
    "sydney opera house": { lat: -33.8568, lon: 151.2153, name: "Sydney Opera House, Australia" },
    "opera house": { lat: -33.8568, lon: 151.2153, name: "Sydney Opera House, Australia" },
    "acropolis": { lat: 37.9715, lon: 23.7267, name: "Acropolis, Athens" },
    "santorini": { lat: 36.3932, lon: 25.4615, name: "Santorini, Greece" },
    "maldives": { lat: 3.2028, lon: 73.2207, name: "Maldives" },
    "bora bora": { lat: -16.5004, lon: -151.7415, name: "Bora Bora, French Polynesia" },
    "sahara desert": { lat: 23.4162, lon: 25.6628, name: "Sahara Desert, Africa" },
    "sahara": { lat: 23.4162, lon: 25.6628, name: "Sahara Desert, Africa" },
    "amazon": { lat: -3.4653, lon: -62.2159, name: "Amazon Rainforest, Brazil" },
    "amazon rainforest": { lat: -3.4653, lon: -62.2159, name: "Amazon Rainforest, Brazil" },
    "antarctica": { lat: -82.8628, lon: 135.0000, name: "Antarctica" },
    "north pole": { lat: 90, lon: 0, name: "North Pole" },
    "south pole": { lat: -90, lon: 0, name: "South Pole" },

    // Countries
    "india": { lat: 20.5937, lon: 78.9629, name: "India" },
    "china": { lat: 35.8617, lon: 104.1954, name: "China" },
    "japan": { lat: 36.2048, lon: 138.2529, name: "Japan" },
    "usa": { lat: 37.0902, lon: -95.7129, name: "United States of America" },
    "united states": { lat: 37.0902, lon: -95.7129, name: "United States of America" },
    "america": { lat: 37.0902, lon: -95.7129, name: "United States of America" },
    "brazil": { lat: -14.2350, lon: -51.9253, name: "Brazil" },
    "australia": { lat: -25.2744, lon: 133.7751, name: "Australia" },
    "canada": { lat: 56.1304, lon: -106.3468, name: "Canada" },
    "germany": { lat: 51.1657, lon: 10.4515, name: "Germany" },
    "france": { lat: 46.2276, lon: 2.2137, name: "France" },
    "italy": { lat: 41.8719, lon: 12.5674, name: "Italy" },
    "spain": { lat: 40.4637, lon: -3.7492, name: "Spain" },
    "uk": { lat: 55.3781, lon: -3.4360, name: "United Kingdom" },
    "united kingdom": { lat: 55.3781, lon: -3.4360, name: "United Kingdom" },
    "england": { lat: 52.3555, lon: -1.1743, name: "England" },
    "russia": { lat: 61.5240, lon: 105.3188, name: "Russia" },
    "mexico": { lat: 23.6345, lon: -102.5528, name: "Mexico" },
    "argentina": { lat: -38.4161, lon: -63.6167, name: "Argentina" },
    "egypt": { lat: 26.8206, lon: 30.8025, name: "Egypt" },
    "south africa": { lat: -30.5595, lon: 22.9375, name: "South Africa" },
    "nigeria": { lat: 9.0820, lon: 8.6753, name: "Nigeria" },
    "kenya": { lat: -0.0236, lon: 37.9062, name: "Kenya" },
    "turkey": { lat: 38.9637, lon: 35.2433, name: "Turkey" },
    "greece": { lat: 39.0742, lon: 21.8243, name: "Greece" },
    "thailand": { lat: 15.8700, lon: 100.9925, name: "Thailand" },
    "vietnam": { lat: 14.0583, lon: 108.2772, name: "Vietnam" },
    "south korea": { lat: 35.9078, lon: 127.7669, name: "South Korea" },
    "korea": { lat: 35.9078, lon: 127.7669, name: "South Korea" },
    "indonesia": { lat: -0.7893, lon: 113.9213, name: "Indonesia" },
    "philippines": { lat: 12.8797, lon: 121.7740, name: "Philippines" },
    "pakistan": { lat: 30.3753, lon: 69.3451, name: "Pakistan" },
    "iran": { lat: 32.4279, lon: 53.6880, name: "Iran" },
    "saudi arabia": { lat: 23.8859, lon: 45.0792, name: "Saudi Arabia" },
    "colombia": { lat: 4.5709, lon: -74.2973, name: "Colombia" },
    "peru": { lat: -9.1900, lon: -75.0152, name: "Peru" },
    "chile": { lat: -35.6751, lon: -71.5430, name: "Chile" },
    "morocco": { lat: 31.7917, lon: -7.0926, name: "Morocco" },
    "nepal": { lat: 28.3949, lon: 84.1240, name: "Nepal" },
    "portugal": { lat: 39.3999, lon: -8.2245, name: "Portugal" },
    "switzerland": { lat: 46.8182, lon: 8.2275, name: "Switzerland" },
    "sweden": { lat: 60.1282, lon: 18.6435, name: "Sweden" },
    "norway": { lat: 60.4720, lon: 8.4689, name: "Norway" },
    "finland": { lat: 61.9241, lon: 25.7482, name: "Finland" },
    "iceland": { lat: 64.9631, lon: -19.0208, name: "Iceland" },
    "new zealand": { lat: -40.9006, lon: 174.8860, name: "New Zealand" },
    "ireland": { lat: 53.1424, lon: -7.6921, name: "Ireland" },
    "poland": { lat: 51.9194, lon: 19.1451, name: "Poland" },
    "ukraine": { lat: 48.3794, lon: 31.1656, name: "Ukraine" },
    "cuba": { lat: 21.5218, lon: -77.7812, name: "Cuba" },
    "jamaica": { lat: 18.1096, lon: -77.2975, name: "Jamaica" },
    "malaysia": { lat: 4.2105, lon: 101.9758, name: "Malaysia" },
    "taiwan": { lat: 23.6978, lon: 120.9605, name: "Taiwan" },
    "qatar": { lat: 25.3548, lon: 51.1839, name: "Qatar" },
    "uae": { lat: 23.4241, lon: 53.8478, name: "United Arab Emirates" },
    "bangladesh": { lat: 23.6850, lon: 90.3563, name: "Bangladesh" },
    "sri lanka": { lat: 7.8731, lon: 80.7718, name: "Sri Lanka" },
    "cambodia": { lat: 12.5657, lon: 104.9910, name: "Cambodia" },
};

// ─── Location Lookup (local cache + live Nominatim geocoding) ───
function findLocationLocal(query) {
    const q = query.toLowerCase().trim();
    // 1. Exact match (always best)
    if (locationDatabase[q]) return locationDatabase[q];
    // 2. Substring match — only with long-enough keys to avoid false positives
    //    e.g. "timbuktu" should NOT match "uk", "easter island" should NOT match "la"
    for (const key in locationDatabase) {
        if (key.length < 4) continue; // skip short keys like 'uk', 'la', 'rio', 'nyc'
        if (q === key || (q.length >= 4 && key.includes(q)) || q.includes(key)) {
            return locationDatabase[key];
        }
    }
    return null;
}

// Live geocoding via OpenStreetMap Nominatim (free, no API key)
async function geocodeOnline(query) {
    try {
        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1&accept-language=en`;
        const response = await fetch(url, {
            headers: { 'User-Agent': 'EarthExplorer/1.0' }
        });
        if (!response.ok) return null;
        const data = await response.json();
        if (data && data.length > 0) {
            const result = data[0];
            const location = {
                lat: parseFloat(result.lat),
                lon: parseFloat(result.lon),
                name: result.display_name.split(',').slice(0, 3).join(', ')
            };
            // Cache the result for instant future lookups
            locationDatabase[query.toLowerCase().trim()] = location;
            return location;
        }
        return null;
    } catch (err) {
        console.warn('Geocoding failed:', err);
        return null;
    }
}

async function findLocation(query) {
    // Try local database first (instant)
    const local = findLocationLocal(query);
    if (local) return local;
    // Fall back to live geocoding (any place on Earth)
    return await geocodeOnline(query);
}

// ─── Globe Setup ───
const canvas = document.getElementById('globe-canvas');
const globeContainer = document.getElementById('globe-container');

// Globe angles — cobe uses:
//   phi = horizontal rotation (longitude direction)
//   theta = vertical tilt (latitude direction)
let currentPhi = 0.3;
let currentTheta = 0.1;
let targetPhi = null;
let targetTheta = null;
let isAnimating = false;
let userInteracting = false;
let pointerDown = false;
let pointerX = 0;
let pointerY = 0;
let globeScale = 1;
let markers = [];
let pendingZoomLocation = null;

// Convert lat/lon to cobe's phi/theta
// In cobe: phi = horizontal rotation, theta = vertical tilt
function latLonToAngles(lat, lon) {
    const phi = -lon * (Math.PI / 180);   // horizontal rotation (negate for correct direction)
    const theta = lat * (Math.PI / 180);  // vertical tilt
    return { phi, theta };
}

// Zoom handling
canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.05 : 0.05;
    globeScale = Math.max(0.5, Math.min(2.5, globeScale + delta));
    canvas.style.transform = `scale(${globeScale})`;
}, { passive: false });

// Pointer events for drag
canvas.addEventListener('pointerdown', (e) => {
    pointerDown = true;
    userInteracting = true;
    pointerX = e.clientX;
    pointerY = e.clientY;
});

window.addEventListener('pointerup', () => {
    pointerDown = false;
    setTimeout(() => { userInteracting = false; }, 600);
});

window.addEventListener('pointermove', (e) => {
    if (pointerDown) {
        const dx = e.clientX - pointerX;
        const dy = e.clientY - pointerY;
        pointerX = e.clientX;
        pointerY = e.clientY;
        // phi = horizontal rotation, theta = vertical tilt
        currentPhi -= dx * 0.005;
        currentTheta += dy * 0.005;
        // Clamp theta to prevent flipping
        currentTheta = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, currentTheta));
    }
});

// Initialize globe
let globe;
try {
    globe = createGlobe(canvas, {
        devicePixelRatio: 2,
        width: 700 * 2,
        height: 700 * 2,
        phi: currentPhi,
        theta: currentTheta,
        dark: 1,
        diffuse: 1.8,
        mapSamples: 20000,
        mapBrightness: 8,
        baseColor: [0.12, 0.15, 0.3],
        markerColor: [0.3, 0.6, 1.0],
        glowColor: [0.08, 0.15, 0.4],
        markers: markers,
        onRender: (state) => {
            // Auto-rotate when idle
            if (!userInteracting && !isAnimating) {
                currentPhi += 0.002;
            }

            // Smooth fly-to animation
            if (isAnimating && targetPhi !== null && targetTheta !== null) {
                const ease = 0.045;
                const dPhi = targetPhi - currentPhi;
                const dTheta = targetTheta - currentTheta;

                // Normalize phi difference for shortest path
                let normalizedDPhi = dPhi;
                if (normalizedDPhi > Math.PI) normalizedDPhi -= 2 * Math.PI;
                if (normalizedDPhi < -Math.PI) normalizedDPhi += 2 * Math.PI;

                currentPhi += normalizedDPhi * ease;
                currentTheta += dTheta * ease;

                if (Math.abs(normalizedDPhi) < 0.003 && Math.abs(dTheta) < 0.003) {
                    currentPhi = targetPhi;
                    currentTheta = targetTheta;
                    isAnimating = false;
                    targetPhi = null;
                    targetTheta = null;

                    // Trigger zoom-in to map after globe rotation completes
                    if (pendingZoomLocation) {
                        setTimeout(() => {
                            zoomIntoMap(pendingZoomLocation.lat, pendingZoomLocation.lon, pendingZoomLocation.name);
                            pendingZoomLocation = null;
                        }, 400);
                    }
                }
            }

            state.phi = currentPhi;
            state.theta = currentTheta;
            state.width = 700 * 2;
            state.height = 700 * 2;
        }
    });
} catch (e) {
    console.error('Failed to initialize globe:', e);
}

// ─── Leaflet Map ───
let leafletMap = null;
let mapMarker = null;
const mapOverlay = document.getElementById('map-overlay');
const mapContainer = document.getElementById('map-container');
const mapBackBtn = document.getElementById('map-back-btn');
const mapLocationName = document.getElementById('map-location-name');
let mapShowing = false;

function initMap() {
    if (leafletMap) return;
    leafletMap = L.map('map-container', {
        zoomControl: true,
        attributionControl: true,
    }).setView([0, 0], 2);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
    }).addTo(leafletMap);
}

function zoomIntoMap(lat, lon, locationName) {
    initMap();
    mapShowing = true;

    // Set map location name
    mapLocationName.textContent = locationName;

    // Show map overlay with globe zoom effect
    mapOverlay.classList.remove('hidden');
    globeContainer.classList.add('zooming');

    setTimeout(() => {
        mapOverlay.classList.add('visible');
        leafletMap.invalidateSize();
        leafletMap.setView([lat, lon], 5, { animate: false });

        // Remove old marker
        if (mapMarker) {
            leafletMap.removeLayer(mapMarker);
        }

        // Custom marker icon
        const markerIcon = L.divIcon({
            className: 'custom-marker',
            html: `<div style="
                width: 20px; height: 20px;
                background: radial-gradient(circle, #4f9cff 0%, #1a6bff 50%, transparent 70%);
                border-radius: 50%;
                box-shadow: 0 0 20px rgba(79,156,255,0.6), 0 0 40px rgba(79,156,255,0.3);
                animation: markerPulse 2s ease-in-out infinite;
            "></div>`,
            iconSize: [20, 20],
            iconAnchor: [10, 10],
        });

        mapMarker = L.marker([lat, lon], { icon: markerIcon }).addTo(leafletMap);

        // Smoothly zoom in after a short pause
        setTimeout(() => {
            leafletMap.flyTo([lat, lon], 12, { duration: 2.5 });
        }, 300);
    }, 600);
}

function zoomOutToGlobe() {
    mapShowing = false;
    mapOverlay.classList.remove('visible');

    setTimeout(() => {
        mapOverlay.classList.add('hidden');
        globeContainer.classList.remove('zooming');
        globeContainer.classList.add('reset');

        // Remove reset class after transition
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                globeContainer.classList.remove('reset');
            });
        });
    }, 600);
}

mapBackBtn.addEventListener('click', zoomOutToGlobe);

// Add marker pulse animation
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
    @keyframes markerPulse {
        0%, 100% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.5); opacity: 0.7; }
    }
    .custom-marker { background: transparent !important; border: none !important; }
`;
document.head.appendChild(pulseStyle);

// ─── Rotate To Function ───
function rotateTo(lat, lon, locationName) {
    // If map is showing, zoom out first
    if (mapShowing) {
        zoomOutToGlobe();
        setTimeout(() => rotateTo(lat, lon, locationName), 800);
        return;
    }

    const angles = latLonToAngles(lat, lon);
    targetPhi = angles.phi;
    targetTheta = angles.theta;
    isAnimating = true;
    userInteracting = false;

    // Store location for post-rotation zoom
    pendingZoomLocation = { lat, lon, name: locationName };

    // Add marker on globe
    markers = [{ location: [lat, lon], size: 0.08 }];

    // Show location label
    const label = document.getElementById('location-label');
    const nameEl = document.getElementById('location-name');
    nameEl.textContent = locationName || `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
    label.classList.remove('hidden');

    clearTimeout(window._labelTimeout);
    window._labelTimeout = setTimeout(() => {
        label.classList.add('hidden');
    }, 6000);
}

// ─── Chat Logic ───
const chatToggle = document.getElementById('chat-toggle');
const chatPanel = document.getElementById('chat-panel');
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chatIconOpen = document.getElementById('chat-icon-open');
const chatIconClose = document.getElementById('chat-icon-close');
const chatBadge = document.getElementById('chat-badge');

let chatOpen = false;

chatToggle.addEventListener('click', () => {
    chatOpen = !chatOpen;
    chatPanel.classList.toggle('hidden', !chatOpen);
    chatIconOpen.classList.toggle('hidden', chatOpen);
    chatIconClose.classList.toggle('hidden', !chatOpen);
    chatBadge.classList.add('hidden');
    if (chatOpen) chatInput.focus();
});

function addBotMessage(text) {
    const div = document.createElement('div');
    div.className = 'message bot';
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addUserMessage(text) {
    const div = document.createElement('div');
    div.className = 'message user';
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
    const div = document.createElement('div');
    div.className = 'typing-indicator';
    div.id = 'typing';
    div.innerHTML = '<span></span><span></span><span></span>';
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTyping() {
    const el = document.getElementById('typing');
    if (el) el.remove();
}

// Welcome
addBotMessage("🌍 Welcome to Earth Explorer! I can fly you to ANY place on Earth — cities, villages, landmarks, mountains, streets, even restaurants! Try \"Take me to Paris\" or \"Where is Mount Kilimanjaro?\"");

function extractLocationQuery(text) {
    const lower = text.toLowerCase().trim();
    const patterns = [
        /(?:take me to|fly to|go to|navigate to|show me|bring me to|head to|travel to|fly me to|zoom to|zoom into|move to|point to|find|locate)\s+(.+)/i,
        /(?:where is|where's|where are)\s+(.+?)[\?\!\.]*$/i,
        /(?:what about|how about|let's see|let's visit|let's go to|i want to see|i want to visit)\s+(.+)/i,
        /(?:show|display|reveal)\s+(.+)/i,
    ];
    for (const pattern of patterns) {
        const match = lower.match(pattern);
        if (match) return match[1].replace(/[?.!,]+$/, '').trim();
    }
    return lower.replace(/[?.!,]+$/, '').trim();
}

async function handleSend() {
    const text = chatInput.value.trim();
    if (!text) return;

    addUserMessage(text);
    chatInput.value = '';

    const locationQuery = extractLocationQuery(text);

    showTyping();

    // Async lookup — tries local DB first, then live geocoding
    const location = await findLocation(locationQuery);

    hideTyping();
    if (location) {
        rotateTo(location.lat, location.lon, location.name);
        const responses = [
            `🚀 Flying to ${location.name}! The globe will rotate and then zoom into the actual map.`,
            `✈️ Setting course for ${location.name}! Watch the globe spin and zoom in.`,
            `🌏 Found ${location.name}! Rotating the globe and opening the map view.`,
            `📍 ${location.name} — here we go! Globe rotating, then zooming into street-level map.`,
        ];
        addBotMessage(responses[Math.floor(Math.random() * responses.length)]);
    } else {
        addBotMessage(`🤔 I couldn't find "${locationQuery}". Try again with a more specific name — any city, village, landmark, street, or address works!`);
    }
}

chatSend.addEventListener('click', handleSend);
chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSend();
});

setTimeout(() => {
    if (!chatOpen) chatBadge.classList.remove('hidden');
}, 3000);

// ─── Quick Location Buttons ───
document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const lat = parseFloat(btn.dataset.lat);
        const lon = parseFloat(btn.dataset.lon);
        const name = btn.textContent.trim();
        rotateTo(lat, lon, name);
    });
});
