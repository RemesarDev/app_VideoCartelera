import MovieHorizontalList from '@/presentation/components/MovieHorizontalList';
import { Ionicons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from 'expo-router';
import React from 'react';
import { Image, Pressable, View } from 'react-native';

type Props = {
  title: string;
  movies: any[];
  extraContent?: React.ReactNode;
};


const GeneralSection = ({ title, movies,extraContent  }: Props) => {
    const navigation = useNavigation();
      const botonMenu = () => { navigation.dispatch(DrawerActions.toggleDrawer);	}
  return (
    <>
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

      <View className="flex items-center justify-center top-20 mb-10">
        <Image
          source={require('../../../assets/images/portal.png')} 
          className="w-80 h-80 " resizeMode="contain"/>
      </View>
      
      {extraContent && (<View className="px-4 mb-4">{extraContent}</View> )}


      <MovieHorizontalList title={title} movies={movies} />
      </LinearGradient>
    </>
      )
}

export default GeneralSection