import Page from "../components/Page";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api/client";

type Client = { id: string; name: string; email?: string };

export default function Clients() {
  const { data, isLoading, isError } = useQuery<Client[]>({
    queryKey: ["clients"],
    queryFn: async () => (await api.get("/api/v1/clients")).data,
    retry: 0,
  });

  return (
    <Page>
      <h1 className="text-2xl font-semibold text-purple-700">Clients</h1>

      {isLoading && <div className="rounded border bg-white p-4">Loading…</div>}
      {isError && (
        <div className="rounded border bg-white p-4 text-red-600">
          Couldn’t load clients. Add <code>GET /api/v1/clients</code> to the API or update the URL.
        </div>
      )}
      {data && (
        <div className="rounded border bg-white">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-3 border-b">Name</th>
                <th className="text-left p-3 border-b">Email</th>
              </tr>
            </thead>
            <tbody>
              {data.map(c => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="p-3 border-b">{c.name}</td>
                  <td className="p-3 border-b">{c.email || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Page>
  );
}
