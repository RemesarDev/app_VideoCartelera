import React from 'react';
import { Image } from 'react-native';
//import { router } from 'expo-router';

interface Props {
    id: number;
    avatar:string;
    className?:string;
}

const ActorAvatar = ({id,avatar,className}:Props) => {
    return (
    //<Pressable className={`active:opacity-90 px-2 ${className}`}
    //    onPress={()=>router.push(`/movie/${id}`)}> 
            <Image
                source={{uri:avatar}}
                className='shadow-lg rounded-2xl w-full h-full'
                style={{
                    width: 85,
                    height: 130,
                }}
                resizeMode='cover'
            />
    //   </Pressable>
    )
}
export default ActorAvatar