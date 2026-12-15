export interface Place {
    name: string
    country: string
    latitude: number
    longitude: number
}

export interface CurrentWeather {
    temperature: number
    feelsLike: number
    windSpeed: number
    weatherCode: number
}

export interface OpenMeteoForecastResponse {
    current: {
        temperature_2m: number
        apparent_temperature: number
        wind_speed_10m: number
        weather_code: number
    }
}

export interface OpenMeteoGeocodingResponse {
    results?: {
        name: string
        country?: string
        latitude: number
        longitude: number
    }[]
}