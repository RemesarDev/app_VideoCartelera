import { Ionicons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from 'expo-router';
import React from 'react';
import { Dimensions, Image, Pressable, Text, View } from 'react-native';

const screenHeight = Dimensions.get('window').height;

const index = () => {
    const navigation = useNavigation();
    const botonMenu = () => { navigation.dispatch(DrawerActions.toggleDrawer);	}
  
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

    <View className="mt-10">
      <View
         style={{ height: screenHeight / 3 }}
          className="flex items-center justify-center mt-12">
          <Image
          source={require('../../../assets/images/portal.png')} 
          className="w-80 h-80"
          resizeMode="contain"
          />
      </View>

      <View>
        <Text className='mb-5 text-center'>Joyts para Android</Text>
        <Text className='mb-5 text-center'>10.0.5</Text>
        <Text className='mb-5 text-center'>CopyRight ® 2025 - Joyts Inc.</Text>
        <Text className='mb-5 text-center'>Av. Caseros 3069, Piso 3</Text>
        <Text className='mb-5 text-center'>CP 1264, Parque Patricios, CABA, Argentina</Text>
      </View>
    </View>
</LinearGradient>
)
}

export default index