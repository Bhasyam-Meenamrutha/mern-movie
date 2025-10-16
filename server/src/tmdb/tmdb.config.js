const baseUrl = process.env.TMDB_BASE_URL;
const key = process.env.TMDB_KEY;

if (!baseUrl) {
  throw new Error("Missing TMDB_BASE_URL in environment");
}

// Basic validation for the API key so we fail fast with a clear message
if (!key || typeof key !== "string" || key.trim() === "" || key.includes("<")) {
  throw new Error(
    "Missing or invalid TMDB_KEY in environment. Set TMDB_KEY in server/.env or your environment variables."
  );
}

const joinUrl = (base, endpoint) => {
  // ensure single slash between base and endpoint
  return base.replace(/\/$/, "") + "/" + endpoint.replace(/^\//, "");
};

const getUrl = (endpoint, params = {}) => {
  const qs = new URLSearchParams(params);
  const query = qs.toString();
  const url = joinUrl(baseUrl, endpoint);
  return query ? `${url}?api_key=${encodeURIComponent(key)}&${query}` : `${url}?api_key=${encodeURIComponent(key)}`;
};

export default { getUrl };