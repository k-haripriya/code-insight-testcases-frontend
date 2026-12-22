import { useQuery } from "@tanstack/react-query";
import { checkBackendHealth } from "@/services/healthService";

export function useHealthCheck() {
  return useQuery({
    queryKey: ["backend-health"],
    queryFn: checkBackendHealth,
  });
}
