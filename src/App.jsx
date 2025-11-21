import { useState } from "react";


let lastCall = 0;
const LIMIT_MS = 300;

async function rateLimitedFetch(url) {
  const now = Date.now();
  const diff = now - lastCall;

  if (diff < LIMIT_MS) {
    await new Promise(res => setTimeout(res, LIMIT_MS - diff));
  }

  lastCall = Date.now();
  return fetch(url);
}

async function loggedFetch(url) {
  const start = performance.now();
  const res = await fetch(url);
  const duration = performance.now() - start;

  console.log("URL:", url);
  console.log("Status:", res.status);
  console.log("Time:", duration + "ms");

  return res;
}


function mapClickData(c) {
  return {
    clickId: c.click_id,
    country: c.country,
    payout: c.payout
  };
}

function mapAllClicks(data) {
  if (!data || !Array.isArray(data.clicks)) {
    console.warn("Invalid API format. Expected clicks: []");
    return [];
  }

  return data.clicks.map(mapClickData);
}


export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  
  const url = "https://api.supplier.com/v1/clicks?publisher_id={pid}&subid={sub}&country={cc}";

  async function fetchData() {
    setLoading(true);
    setError(null);

    try {
      
      await rateLimitedFetch(url);
      const res = await loggedFetch(url);

      if (!res.ok) {
        throw new Error(`Status: ${res.status}`);
      }

      const json = await res.json();

      
      const mapped = mapAllClicks(json);
      setData(mapped);

    } catch (err) {
      setError(err.message);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>React Example: PDF Click Tracking API</h1>

      <button onClick={fetchData}>Load Click Data</button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {data && (
        <>
          <pre>{JSON.stringify(data, null, 2)}</pre>

          {data.map((click, index) => (
            <div key={index}>
              <h3>Click ID: {click.clickId}</h3>
              <p>Country: {click.country}</p>
              <p>Payout: ${click.payout}</p>
              <hr />
            </div>
          ))}
        </>
      )}
    </div>
  );
}
