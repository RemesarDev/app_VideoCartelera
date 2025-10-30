
import { getActorsByMovieId } from '@/core/actions/actors/getActorsById.actions';
import { useQuery } from '@tanstack/react-query';

export const useActors = (id:number) => {
  const actorsQuery = useQuery({
    queryKey: ['actors', id],
    queryFn: ()=>getActorsByMovieId(id),
    staleTime: 1000 * 60 * 60 * 24,
  })
  return{actorsQuery}
}