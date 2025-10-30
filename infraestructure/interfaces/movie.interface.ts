export interface Movie{
    id: number;
    title: string;
    description: string;
    releaseDate: Date;
    rating: number;
    poster: string;
    backdrop: string;
}

export interface CompleteMovie extends Movie {
    generos: string[];
    duracion: number;
    presupuesto: number;
    tituloOriginal: string;
    companiasProductoras: string[];
}