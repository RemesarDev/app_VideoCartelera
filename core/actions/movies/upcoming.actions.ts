import { movieApi } from '@/core/api/movie-api';
import { MovieDBMoviesResponse } from '@/infraestructure/interfaces/moviedb-response';
import { MovieMapper } from '@/infraestructure/mappers/movie.mapper';

export const upcomingActions = async () => {
    try {
        const {data} = await movieApi.get<MovieDBMoviesResponse>('/upcoming')
        //console.log(JSON.stringify(data,null,2));
        const movies = data.results.map(MovieMapper.fromTheMovieDBToMovie);
        //console.log(movies);
        return movies;
    } catch (error){
        console.log(error);
        throw 'No se pudo cargar la lista de peliculas.';
    }
}