import MovieHorizontalList from '@/presentation/components/MovieHorizontalList';
import { useMovies } from '@/presentation/hooks/useMovies';
import { Ionicons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from 'expo-router';
import React from 'react';
import { ActivityIndicator, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HomeScreen = () => {
    const safeArea = useSafeAreaInsets();
    const{nowPlayingQuery} =useMovies();
    const{popularQuery} =useMovies();
    const{topRatedQuery} =useMovies();
    const{upcomingQuery} =useMovies();
    const navigation = useNavigation();
          const botonMenu = () => { navigation.dispatch(DrawerActions.toggleDrawer);	}
          
  if (nowPlayingQuery.isLoading){
    return (
      <View className='flex-1 justify-center items-center'>
        <ActivityIndicator color={'purple'} size={50}/>
      </View>
    )
  }
  
  return (
    <LinearGradient 
            colors={['#EF2967','#FFFFFF']}
            start={[0,0]}
            end={[0,1]}
            style={{flex: 1}}
          >
    <Pressable onPress={() => botonMenu()}
        className="absolute top-10 left-4 z-10">
        <Ionicons name="list-outline" size={30} color="#fff" />
    </Pressable>
  
  <ScrollView
        contentContainerStyle={{ paddingTop: safeArea.top, paddingBottom: safeArea.bottom }}
        showsVerticalScrollIndicator={false}
      >
    <View className='mt-2' style={{paddingTop: safeArea.top}}>
      <MovieHorizontalList title='Ahora en Cines' movies={nowPlayingQuery.data ?? []}/>
      <MovieHorizontalList title='Populares' movies={popularQuery.data ?? []}/>
      <MovieHorizontalList title='Mejor puntuadas' movies={topRatedQuery.data ?? []}/>
      <MovieHorizontalList title='Proximamente' movies={upcomingQuery.data ?? []}/>
    </View>
  </ScrollView>

    </LinearGradient>
      )
}

export default HomeScreen