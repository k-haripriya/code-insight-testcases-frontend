import API from "./api";
import { API_ENDPOINTS } from "@/constants/api/Endpoints";
import { HealthResponse } from "./responseTypes";

export const checkBackendHealth = async (): Promise<HealthResponse> => {
  const response = await API.get<HealthResponse>(API_ENDPOINTS.HEALTH);

  return response.data;
};
