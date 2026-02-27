import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useEffect, useState } from 'react';

export interface FeedbackItem {
  name: string;
  stars: number;
  message: string;
  timestamp: bigint;
}

// Delay feedback queries until after initial page paint for better performance
function useDelayedReady(delayMs = 600) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setReady(true), delayMs);
    return () => clearTimeout(id);
  }, [delayMs]);
  return ready;
}

export function useGetAllFeedback() {
  const { actor, isFetching } = useActor();
  const delayed = useDelayedReady(600);

  return useQuery<FeedbackItem[]>({
    queryKey: ['feedback'],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.getAllFeedback();
      return raw.map(([name, stars, message, timestamp]) => ({
        name,
        stars: Number(stars),
        message,
        timestamp,
      }));
    },
    enabled: !!actor && !isFetching && delayed,
  });
}

export function useGetAverageRating() {
  const { actor, isFetching } = useActor();
  const delayed = useDelayedReady(600);

  return useQuery<number>({
    queryKey: ['averageRating'],
    queryFn: async () => {
      if (!actor) return 0;
      return actor.getAverageRating();
    },
    enabled: !!actor && !isFetching && delayed,
  });
}

export function useGetFeedbackCount() {
  const { actor, isFetching } = useActor();
  const delayed = useDelayedReady(600);

  return useQuery<bigint>({
    queryKey: ['feedbackCount'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getFeedbackCount();
    },
    enabled: !!actor && !isFetching && delayed,
  });
}

export function useAddFeedback() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      name,
      stars,
      message,
    }: {
      name: string;
      stars: number;
      message: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addFeedback(name, BigInt(stars), message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feedback'] });
      queryClient.invalidateQueries({ queryKey: ['averageRating'] });
      queryClient.invalidateQueries({ queryKey: ['feedbackCount'] });
    },
  });
}
