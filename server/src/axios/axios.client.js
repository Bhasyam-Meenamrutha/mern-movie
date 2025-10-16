import axios from "axios";

// create a shared axios instance with a reasonable timeout
const client = axios.create({
  timeout: 10000, // 10 seconds
  headers: {
    Accept: "application/json",
    "Accept-Encoding": "identity",
    "User-Agent": "mern-movie/1.0"
  }
});

const get = async (url) => {
  try {
    const response = await client.get(url);
    return response.data;
  } catch (err) {
    // rethrow with a clearer message for timeouts and network errors
    if (err.code === "ECONNABORTED") {
      throw new Error(`Request timed out when fetching ${url}`);
    }
    throw err;
  }
};

export default { get };