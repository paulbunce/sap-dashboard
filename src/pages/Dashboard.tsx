import Page from "../components/Page";

export default function Dashboard() {
  async function checkApi() {
    try {
      const url = `${import.meta.env.VITE_API_BASE_URL}/api/v1/health`;
      console.log("Checking API:", url);
      const res = await fetch(url, { method: "GET" });
      console.log("Status:", res.status);
      const data = await res.json();
      console.log("JSON:", data);
      alert(`API responded: ${JSON.stringify(data)}`);
    } catch (e) {
      console.error("API check failed:", e);
      alert("API check failed — see console.");
    }
  }

  return (
    <Page>
      <h1 className="text-2xl font-semibold text-purple-700">Dashboard</h1>

      <div className="rounded border bg-white p-4">
        <p className="text-sm text-gray-600 mb-3">
          Click the button to call <code>/api/v1/health</code>.
        </p>
        <button
          className="rounded bg-gray-900 text-white px-4 py-2 hover:opacity-90"
          onClick={checkApi}
        >
          Check API health
        </button>
      </div>
    </Page>
  );
}
