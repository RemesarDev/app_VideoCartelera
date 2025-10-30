import { Casting } from "@/infraestructure/interfaces/casting.interface";
import { FlatList, Text, View } from "react-native";
import ActorAvatar from "./ActorAvatar";

interface Props{
    actores:Casting[];
}

const CastingMovieList = ({actores}:Props) => {
    return (
        <View>
            <FlatList
                horizontal={true}
                data={actores}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item)=>`${item.id}`}
                renderItem= {({item}) => (
                    <View className='mr-3 items-center' style={{ width: 80 }}>
                        <ActorAvatar id={item.id} avatar={item.avatar}/>
                        <Text className="text-center font-bold"
                            numberOfLines={2}
                            ellipsizeMode="tail"
                            >{item.name}</Text>
                        <Text className="text-center">como</Text>
                        <Text className="text-center font-bold"
                            numberOfLines={2}
                            ellipsizeMode="tail">{item.character}</Text>
                    </View>
                )}
            />
        </View>
    )
}

export default CastingMovieList