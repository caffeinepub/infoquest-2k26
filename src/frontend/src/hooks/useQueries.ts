import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSubmitRegistration() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      college: string;
      phone: string;
      event: string;
      teamMembers: string;
    }) => {
      if (!actor) throw new Error("Not connected to backend");
      return actor.submitRegistration(
        data.name,
        data.college,
        data.phone,
        data.event,
        data.teamMembers,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["registrations"] });
    },
  });
}
