import { nowPlayingActions } from "@/core/actions/movies/now-playing.actions";
import { popularActions } from "@/core/actions/movies/popular.actions";
import { topRatedActions } from "@/core/actions/movies/top-rated.actions";
import { upcomingActions } from "@/core/actions/movies/upcoming.actions";
import { useQuery } from "@tanstack/react-query";

export const useMovies = () => {
  const nowPlayingQuery = useQuery({
    queryKey: ['movies', 'nowPlaying'],
    queryFn: nowPlayingActions,
    staleTime: 1000 * 60 * 60 * 24,
  });

  const popularQuery = useQuery({
    queryKey: ['movies', 'popular'],
    queryFn: popularActions,
    staleTime: 1000 * 60 * 60 * 24,
  });

    const topRatedQuery = useQuery({
    queryKey: ['movies', 'topRated'],
    queryFn: topRatedActions,
    staleTime: 1000 * 60 * 60 * 24,
  });

    const upcomingQuery = useQuery({
    queryKey: ['movies', 'upcoming'],
    queryFn: upcomingActions,
    staleTime: 1000 * 60 * 60 * 24,
  });
  return { nowPlayingQuery, popularQuery, topRatedQuery, upcomingQuery };
};