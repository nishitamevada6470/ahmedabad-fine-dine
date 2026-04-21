import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Reservation, ReservationRequest } from "../backend";

export function useReservation(code: string | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Reservation | null>({
    queryKey: ["reservation", code],
    queryFn: async () => {
      if (!code || !actor) return null;
      return actor.getReservationByCode(code);
    },
    enabled: !!code && !!actor && !isFetching,
  });
}

export function useMakeReservation() {
  const { actor } = useActor(createActor);
  return useMutation<Reservation, Error, ReservationRequest>({
    mutationFn: async (req: ReservationRequest) => {
      if (!actor) throw new Error("Backend not available. Please try again.");
      const result = await actor.makeReservation(req);
      if (result.__kind__ === "Err") {
        throw new Error(result.Err);
      }
      return result.Ok;
    },
  });
}
