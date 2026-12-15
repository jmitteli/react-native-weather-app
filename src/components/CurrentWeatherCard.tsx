import { StyleSheet, Text, View } from "react-native"
import { CurrentWeather, Place } from "../types/weather"
import { describeWeatherCode } from "../utils/weatherLogic"

interface CurrentWeatherCardProps {
    place: Place
    weather: CurrentWeather
}

export default function CurrentWeatherCard({ place, weather }: CurrentWeatherCardProps) {
    return (
        <View style={styles.card}>
            <Text style={styles.place}>
                {place.name}, {place.country}
            </Text>
            { }
            <Text style={styles.temperature}>{Math.round(weather.temperature)} °C</Text>
            <Text style={styles.text}>{describeWeatherCode(weather.weatherCode)}</Text>
            <Text style={styles.text}>Feels like {Math.round(weather.feelsLike)} °C</Text>
            <Text style={styles.text}>Wind {weather.windSpeed.toFixed(1)} m/s</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        gap: 4,
    },
    place: {
        fontSize: 20,
        fontWeight: '600',
    },
    temperature: {
        fontSize: 44,
        fontWeight: '700',
    },
    text: {
        fontSize: 16,
        color: '#444444',
    },
    advice: {
        marginTop: 8,
        fontSize: 15,
        textAlign: 'center',
    },
})