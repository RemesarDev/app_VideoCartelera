import { movieApi } from "@/core/api/movie-api";
import { MovieDBResponseMovie } from "@/infraestructure/interfaces/moviedb-response-movie";
import { MovieMapper } from "@/infraestructure/mappers/movie.mapper";
//import { MovieMapper } from "@/infraestructure/mappers/movie.mapper"

export const getMovieById = async(id:number) =>{
    try{
        const{data} = await movieApi.get<MovieDBResponseMovie>(`/${id}`)
        console.log('Pelicula - HTTP Cargada')
        return MovieMapper.fromTheMovieDBMovieToMovie(data);
    }catch(error){
        console.log(error);
        throw 'No se pudo cargar la lista de peliculas';
    }
}