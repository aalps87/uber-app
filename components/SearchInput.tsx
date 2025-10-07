import { View, Text, TextInput, Image, FlatList, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { icons } from '@/constants'
import axios from 'axios'
import { useLocationStore } from '@/store'
import { router } from 'expo-router'

interface onPlaceSelectedType {
    address: string,
    latitude: number,
    longitude: number
}

interface Suggestion {
    properties: {
        formatted: string;
        place_id: string;
        lat: number;
        lon: number;
        // Adicione outras propriedades conforme necessário
    };
}

const SearchInput = () => {

    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
    const [loading, setLoading] = useState(false);
    const { setDestinationLocation } = useLocationStore()

    const API_KEY = process.env.EXPO_PUBLIC_GEOAPIFY_KEY; // Substitua pela sua k
    useEffect(() => {
        if (query.length > 0) { // Só busca após 3 caracteres
            const timer = setTimeout(() => fetchSuggestions(), 300); // Debounce
            return () => clearTimeout(timer);
        } else {
            setSuggestions([]);
        }
    }, [query]);

    const fetchSuggestions = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                `https://api.geoapify.com/v1/geocode/autocomplete`,
                {
                    params: {
                        text: query,
                        apiKey: API_KEY,
                        limit: 5,
                        lang: 'pt', // Idioma português
                        bias: 'countrycode:br', // Prioriza Brasil
                    }
                }
            );
            setSuggestions(response.data.features || []);
        } catch (error) {
            console.error('Geoapify error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSelect = (place: any) => {
        setQuery(place.properties.formatted);
        setSuggestions([]);
        setDestinationLocation({
            address: place.properties.formatted,
            latitude: place.properties.lat,
            longitude: place.properties.lon,
        })
        router.push('/(root)/find-ride')
    };

    return (
        <>
            <View className='items-center justify-center flex flex-row mt-3 mb-4'>
                <View className='flex flex-row items-center justify-start w-full bg-gray-100 rounded-2xl px-5'>
                    <Image source={icons.search} className='w-6 h-6 mr-2' />
                    <TextInput value={query} onChangeText={setQuery} className='h-full flex-1 items-center' placeholder='Where to go?' placeholderTextColor="#A1A1A1" />
                </View>
            </View>

            {suggestions.length > 0 && (
                <View className='w-full mt-2 items-start justify-start rounded-lg bg-transparent mb-5'>
                    <FlatList
                        data={suggestions}
                        keyExtractor={(item) => item.properties.place_id}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                className='p-3'
                                onPress={() => handleSelect(item)}
                            >
                                <Text>{item.properties.formatted}</Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            )}
        </>
    )
}

export default SearchInput