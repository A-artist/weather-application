# Weather Application

A React-based weather application that displays current weather, forecast, and additional weather features by integrating with the OpenWeatherMap API.

## Features

- Search for weather by location
- View current weather details
- Access 5-day weather forecast
- View air quality information
- Check UV index
- Responsive design for all devices

## Prerequisites

- Node.js (version 12 or higher)
- npm (comes with Node.js)

## Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

## API Key Setup

1. Go to [OpenWeatherMap](https://openweathermap.org/api) and sign up for a free account
2. Navigate to your account dashboard and copy your API key
3. Create a `.env` file in the root directory of the project (if it doesn't exist)
4. Add your API key to the `.env` file:

```
REACT_APP_WEATHER_API_KEY=your_actual_api_key_here
```

**Important Notes:**
- Free API keys typically take 2-10 minutes to activate after registration
- Make sure to replace `your_actual_api_key_here` with your real API key
- After adding the API key, restart the development server
- Your API key should have the following permissions enabled: Current weather, 5 day forecast, Air pollution, UV index

## Running the Application

To start the development server:

```bash
npm start
```

The application will be available at `http://localhost:3000`

## Building for Production

To create a production-ready build:

```bash
npm run build
```

## Project Structure

```
src/
├── components/           # React components
│   ├── SearchComponent.js
│   ├── CurrentWeather.js
│   ├── WeatherHistory.js
│   └── AdditionalFeatures.js
├── services/             # API services
│   └── WeatherService.js
├── utils/                # Utility functions
│   └── formatUtils.js
├── App.js               # Main application component
└── index.js             # Entry point
```

## API Integration

The application uses the OpenWeatherMap API to fetch:

- Current weather data
- 5-day weather forecast
- Air pollution data
- UV index

## Technologies Used

- React
- JavaScript (ES6+)
- CSS
- Axios (for API requests)
- OpenWeatherMap API

## Responsive Design

The application is built with responsive design principles to work well on mobile, tablet, and desktop devices.