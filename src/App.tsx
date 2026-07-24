import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

import { Router } from "./Router";
import { AuthProvider } from "./app/contexts/AuthContext";
import { TenantProvider } from "./app/contexts/TenantContext";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TenantProvider>
        <AuthProvider>
          <Router />

          <Toaster />
        </AuthProvider>
      </TenantProvider>
    </QueryClientProvider>
  );
}
