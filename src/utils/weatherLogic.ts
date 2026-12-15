

//Gives weather information nice symbols by the weather code
export function describeWeatherCode(code: number): string {
    if (code === 0) return '☀️ Clear sky';
    if (code <= 2) return '⛅ Partly cloudy';
    if (code === 3) return '☁️ Overcast';
    if (code <= 48) return '🌫️ Fog';
    if (code <= 67) return '🌧️ Rain';
    if (code <= 77) return '❄️ Snow';
    if (code <= 82) return '🌧️ Rain showers';
    if (code <= 86) return '🌨️ Snow showers';
    return '⛈️ Thunderstorm';
}