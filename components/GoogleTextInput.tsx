import { View, Text, Image } from 'react-native'
import React from 'react'
import { GoogleInputProps } from '@/types/type'
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete'
import { icons } from '@/constants'

const googlePlacesApi = process.env.EXPO_PUBLIC_GOOGLE_KEY

const GoogleTextInput = ({ icon, initialLocation, containerStyle, handlePress, textInputBackgroundColor }: GoogleInputProps) => {
    return (
        <View className={`flex flex-row items-center justify-center relative z-50 rounded-xl ${containerStyle} mb-5`}>

        </View>
    )
}

export default GoogleTextInput