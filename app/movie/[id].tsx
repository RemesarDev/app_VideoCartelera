import DescriptionMovie from '@/presentation/components/movie/DescriptionMovie';
import HeaderMovie from '@/presentation/components/movie/HeaderMovie';
import { useActors } from '@/presentation/hooks/useActors';
import { useMovie } from '@/presentation/hooks/useMovie';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';


const PantallaPelicula = () => {
    const{id} = useLocalSearchParams();
    const{movieQuery}=useMovie(+id);
    const{actorsQuery}=useActors(+id);

    if(movieQuery.isLoading || !movieQuery.data){
      return(
        <View className='flex flex-1 justify-center items-center'>
          <Text className='mb-4'>Espere por favor</Text>
          <ActivityIndicator color='purple' size={30}/>
        </View>
      )
    }
  return (
    <ScrollView>
        <HeaderMovie
          poster={movieQuery.data?.poster}
          tituloOriginal={movieQuery.data?.tituloOriginal}
          titulo={movieQuery.data?.title}
        />
        <DescriptionMovie 
          puntaje={movieQuery.data?.rating}
          generos={movieQuery.data?.generos}
          sinopsis={movieQuery.data?.description}
          presupuesto={movieQuery.data?.presupuesto}
          actores={actorsQuery.data ?? []}
        />
    </ScrollView>
  )
}

export default PantallaPelicula