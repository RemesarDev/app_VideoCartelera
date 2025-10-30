import { Ionicons } from '@expo/vector-icons';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { Drawer } from 'expo-router/drawer';
import { Text, View } from 'react-native';

export default function DrawerLayout() {
    return (
    <Drawer
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#EF2967',
      }}
      drawerContent={(props) => (
        <DrawerContentScrollView {...props}>
          <View className="flex justify-center items-center rounded-2xl mx-1 p-1 mb-10 h-[150px]  bg-[#ebbaca] ">
            <View className="flex justify-center items-center rounded-2xl h-24 w-24 bg-[#EF2967] ">
              <Text className="text-white font-bold text-3xl">Joyts</Text>
              <Ionicons name="videocam-outline" size={40} color={'white'} />
            </View>
          </View>
          <DrawerItemList {...props} />
        </DrawerContentScrollView>
      )}
    >

      <Drawer.Screen
        name="inicio/index" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Inicio',
          title: 'Inicio',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="populares/index" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Populares',
          title: 'Populares',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="film-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="mejores/index" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Mejores Calificadas',
          title: 'Mejores Calificadas',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="thumbs-up-outline" size={size} color={color} />
          ),
        }}
      />
            <Drawer.Screen
        name="proximamente/index" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Proximamente en Cines',
          title: 'Proximamente en Cines',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="calendar-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="todas/index" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Todas las Peliculas',
          title: 'Todas las Peliculas',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="ticket-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="acerca/index" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: 'Acerca de Joyts',
          title: 'Acerca de Joyts',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="information-circle-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
  );
}
