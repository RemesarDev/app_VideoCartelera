import { FormatearPresupuesto } from '@/config/ayuda/formato';
import React from 'react';
import { Text, View } from 'react-native';
import CastingMovieList from './CastingMovieList';

interface Props{
    puntaje: number;
    generos: string[];
    sinopsis: string;
    presupuesto: number;
    actores: any[];
}


const DescriptionMovie = ({puntaje,generos,sinopsis,presupuesto,actores}:Props) => {
  return (
    <View className='px-5'>
        <Text className='font-normal'>{puntaje.toFixed(2)} - {generos.join(', ')}</Text>
        <Text className='font-bold mt-5'>Sinopsis</Text>
        <Text className='text-justify mt-1'>{sinopsis}</Text>
        <Text className='font-bold'>US{FormatearPresupuesto.formato(presupuesto)}</Text>

        <Text className='font-bold mt-5'>Reparto </Text>
        <CastingMovieList actores={actores} />
    </View>
  )
}

export default DescriptionMovie