import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";
const qc = new QueryClient();
export function WithQuery({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
}
