import { movieApi } from "@/core/api/movie-api";
import { MovieDBResponseCasting } from "@/infraestructure/interfaces/moviedb-responde-casting";
import { MovieMapper } from "@/infraestructure/mappers/movie.mapper";


export const getActorsByMovieId = async (id: number) => {
    try {
        const{data} = await movieApi.get<MovieDBResponseCasting>(`/${id}/credits`)
        return data.cast.map(MovieMapper.fromTheMovieDBCastingToMovie);   
    } catch (error){
        console.log(error);
        throw 'No se pudo cargar la lista de actores.';
    }
}
