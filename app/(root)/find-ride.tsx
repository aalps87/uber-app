import { View, Text } from 'react-native'
import React from 'react'
import { useLocationStore } from '@/store'

const findRide = () => {
    const { userAddress, destinationAddress, setDestinationLocation, setUserLocation } = useLocationStore()
    return (
        <View>
            <Text className='text-2xl'>You are here: {userAddress}</Text>
            <Text className='text-2xl'>You are here: {destinationAddress}</Text>
        </View>
    )
}

export default findRide