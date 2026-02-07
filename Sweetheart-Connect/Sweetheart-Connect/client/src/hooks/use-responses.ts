import { useMutation } from "@tanstack/react-query";
import { api, type InsertResponse } from "@shared/routes";
import { apiRequest } from "@/lib/queryClient";

export function useCreateResponse() {
  return useMutation({
    mutationFn: async (data: InsertResponse) => {
      const res = await apiRequest(
        api.responses.create.method,
        api.responses.create.path,
        data
      );
      return api.responses.create.responses[201].parse(await res.json());
    },
    onError: (error) => {
      console.error("Failed to save response:", error);
      // We explicitly don't show an error to the user to keep the vibe positive
      // Just log it for debugging
    }
  });
}
