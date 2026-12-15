import { CurrentWeather, OpenMeteoForecastResponse, OpenMeteoGeocodingResponse, Place } from "../types/weather"


export async function findPlaceByName(cityName: string): Promise<Place> {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`

    const response = await fetch(url)
    if (!response.ok) {
        throw new Error(`City serach failed (HTTP ${response.status})`)
    }

    const data = (await response.json()) as OpenMeteoGeocodingResponse
    const firstResult = data.results?.[0]

    if (!firstResult) {
        throw new Error(`City "${cityName}" was not found`)
    }

    return {
        name: firstResult.name,
        country: firstResult.country ?? '',
        latitude: firstResult.latitude,
        longitude: firstResult.longitude,
    }


}

export async function fetchCurrentWeather(place: Place): Promise<CurrentWeather> {
    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}` +
        `&current=temperature_2m,apparent_temperature,wind_speed_10m,weather_code&wind_speed_unit=ms`

    const response = await fetch(url)
    if (!response.ok) {
        throw new Error(`Weather request failed (HTTP ${response.status})`);
    }

    const data = (await response.json()) as OpenMeteoForecastResponse

    return {
        temperature: data.current.temperature_2m,
        feelsLike: data.current.apparent_temperature,
        windSpeed: data.current.wind_speed_10m,
        weatherCode: data.current.weather_code,
    }
}