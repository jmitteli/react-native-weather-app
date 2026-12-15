# Weather App

React Native (Expo, TypeScript) app for the assignment *Retrieving data from API*.

## Features
- Search a city by name and show its current weather: temperature, feels like, wind and conditions
- Logic beyond displaying data:
  - City name → coordinates (geocoding), then coordinates → weather (two chained API calls)
  - WMO weather code → readable text and icon
  - Error handling for unknown cities and failed requests

## API
[Open-Meteo](https://open-meteo.com) Geocoding API and Forecast API. Free, no API key needed.

## Run
```bash
npm install
npx expo start
```
Scan the QR code with Expo Go.

## Structure
```
App.tsx                    main screen and UI state
src/services/              API calls
src/utils/weatherLogic.ts  logic functions
src/components/            UI components
src/types/weather.ts       shared types
```