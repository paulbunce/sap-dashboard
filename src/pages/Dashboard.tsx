import Page from "../components/Page";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api/client";

export default function Dashboard() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["health"],
    queryFn: async () => (await api.get("/api/v1/health")).data,
    refetchOnWindowFocus: false,
  });

  return (
    <Page>
      <h1 className="text-2xl font-semibold text-purple-700">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="rounded border bg-white p-4">
          <div className="text-xs uppercase text-gray-500">API</div>
          <div className="text-sm mt-1">
            {isLoading && "Checking…"}
            {isError && <span className="text-red-600">Unavailable</span>}
            {data && <code className="text-emerald-700">{JSON.stringify(data)}</code>}
          </div>
        </div>

        <div className="rounded border bg-white p-4">
          <div className="text-xs uppercase text-gray-500">Clients</div>
          <div className="text-2xl font-semibold">0</div>
        </div>
        <div className="rounded border bg-white p-4">
          <div className="text-xs uppercase text-gray-500">Projects</div>
          <div className="text-2xl font-semibold">0</div>
        </div>
      </div>

      <div className="rounded border bg-white p-4">
        <div className="text-sm text-gray-500 mb-2">Welcome</div>
        <p className="text-gray-700">
          This panel shows FastAPI health from <code>/api/v1/health</code>. When you add endpoints,
          we’ll light up the other cards.
        </p>
      </div>
    </Page>
  );
}
