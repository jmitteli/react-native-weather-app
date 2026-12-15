import { StatusBar } from 'expo-status-bar'
import { ActivityIndicator, StyleSheet, Text } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

import CurrentWeatherCard from './src/components/CurrentWeatherCard';
import SearchBar from './src/components/SearchBar';
import { fetchCurrentWeather, findPlaceByName } from './src/services/weatherService';
import { CurrentWeather, Place } from './src/types/weather';

export default function App() {
  const [place, setPlace] = useState<Place | null>(null)
  const [weather, setWeather] = useState<CurrentWeather | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

 
  const handleSearch = async (cityName: string): Promise<void> => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const foundPlace = await findPlaceByName(cityName);
      const currentWeather = await fetchCurrentWeather(foundPlace);
      setPlace(foundPlace);
      setWeather(currentWeather);
    } catch (error: unknown) {
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar style="dark" />
        <Text style={styles.header}>Weather</Text>
        {}
        <SearchBar onSearch={(cityName) => void handleSearch(cityName)} disabled={isLoading} />
        {isLoading && <ActivityIndicator size="large" />}
        {errorMessage && <Text style={styles.error}>{errorMessage}</Text>}
        {!isLoading && place && weather && <CurrentWeatherCard place={place} weather={weather} />}
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#cfe2f5',
    padding: 16,
    gap: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
  },
  error: {
    color: '#b00020',
    backgroundColor: '#fde8ea',
    padding: 10,
    borderRadius: 8,
  },
})
