import { Casting } from "../interfaces/casting.interface"
import { CompleteMovie, Movie } from "../interfaces/movie.interface"
import { Cast } from "../interfaces/moviedb-responde-casting"
import { Result } from "../interfaces/moviedb-response"
import { MovieDBResponseMovie } from "../interfaces/moviedb-response-movie"

export class MovieMapper {
    static fromTheMovieDBToMovie = (movie : Result): Movie =>{
        return{
            id: movie.id,
            title: movie.title,
            description: movie.overview,
            releaseDate: new Date(movie.release_date),
            poster: `https://image.tmdb.org/t/p/w500/${movie.poster_path}`,
            backdrop: `https://image.tmdb.org/t/p/w500/${movie.backdrop_path}`,
            rating: movie.vote_average,
        }
    }

    static fromTheMovieDBMovieToMovie = (movie:MovieDBResponseMovie): CompleteMovie =>{
        return{
            id: movie.id,
            title: movie.title,
            description: movie.overview,
            releaseDate: movie.release_date,
            poster: `https://image.tmdb.org/t/p/w500/${movie.poster_path}`,
            backdrop: `https://image.tmdb.org/t/p/w500/${movie.backdrop_path}`,
            rating: movie.vote_average,
            generos: movie.genres.map(g=>g.name),
            duracion: movie.runtime,
            presupuesto: movie.budget,
            tituloOriginal: movie.original_title,
            companiasProductoras: movie.production_companies.map(c=>c.name),
        }
    }
    
    static fromTheMovieDBCastingToMovie = (actor:Cast): Casting =>{
        return{
                id:actor.id,
                name: actor.name,
                character: actor.character ?? 'No character',
                avatar: actor.profile_path ? `https://image.tmdb.org/t/p/w500/${actor.profile_path}`: 'https://i.stack.imgur.com/160Hf.png',
                //require('../../assets/images/avatarNotFound.png')
        }
    }
}