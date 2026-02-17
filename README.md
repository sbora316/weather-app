# Weather App

A simple and intuitive React application that allows users to check the current weather for any city using the OpenWeatherMap API.

## Features

- **City Search**: Enter a city name to get real-time weather updates.
- **Weather Details**: Displays current temperature, humidity, and a brief description of the weather conditions.
- **Error Handling**: Provides clear error messages if a city is not found or if there are network issues.
- **Responsive Design**: Clean and simple interface.

## Tech Stack

- [React](https://react.dev/) - JS library for building user interfaces
- [Vite](https://vitejs.dev/) - Frontend build tool
- [OpenWeatherMap API](https://openweathermap.org/api) - Weather data source
- CSS - Styling

## Setup & Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd weather-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the application:**
    ```bash
    npm run dev
    ```

4.  **Open in Browser:**
    Navigate to `http://localhost:5173` (or the port shown in your terminal).

## Note on API Key

This project uses a hardcoded API key for demonstration purposes. In a production environment, this should be stored in an environment variable (e.g., `.env` file) to ensure security.
