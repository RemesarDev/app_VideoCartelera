import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, PressableProps, Text } from 'react-native';

interface Props extends PressableProps {
  label: string;
  iconName: keyof typeof Ionicons.glyphMap;
}

const HomeButton = ({ label, iconName, onPress, ...rest }: Props) => {
  return (
    <Pressable
      className="w-[45%] bg-[#EF2967] rounded-xl p-4 mb-4 flex-col items-center justify-center"
      onPress={onPress}
      {...rest} 
    >
      {({ pressed }) => (
        <>
          <Text
            className={`text-white text-center font-semibold ${
              pressed ? 'opacity-50' : 'opacity-100'
            }`}
          >
            {label}
          </Text>
          <Ionicons
            name={iconName}
            size={30}
            color="#fff"
            style={{ opacity: pressed ? 0.5 : 1 }}
          />
        </>
      )}
    </Pressable>
  );
};

export default HomeButton;
