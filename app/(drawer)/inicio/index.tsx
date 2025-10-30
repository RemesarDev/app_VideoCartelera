import GeneralSectionDrawer from '@/presentation/components/section/GeneralSectionDrawer';
import HomeButton from '@/presentation/components/section/HomeButton';
import { useMovies } from '@/presentation/hooks/useMovies';
import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';


const Index = () => {
  const{nowPlayingQuery} =useMovies();
  return (
    <GeneralSectionDrawer title="" movies={nowPlayingQuery.data ?? []} 
    extraContent={
      <View className="flex-row flex-wrap justify-between px-6 mt-5 mb-10">
    <HomeButton
          label="Populares"
          iconName="film-outline"
          onPress={() => router.push('/(drawer)/populares')}
        />
    <HomeButton 
      label="Mejores Calificados"
      iconName="thumbs-up-outline"
      onPress={() => router.push('/(drawer)/mejores')}
    />
    <HomeButton 
      label="Proximos estrenos"
      iconName="calendar-outline"
      onPress={() => router.push('/(drawer)/proximamente')}
    />
    <HomeButton 
      label="Todas las Peliculas"
      iconName="ticket-outline"
      onPress={() => router.push('/(drawer)/todas')}
    />
      </View>
    }/>
  );
};

export default Index;