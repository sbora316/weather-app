import { useState } from 'react';
import Searchbar from './SearchBar';
import DisplayWeather from './DisplayWeather';
import ErrorMessage from './ErrorMessage';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const apiKey = " ";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

  const fetchWeather = async () => {
    if (!city) return; // Don't search if the input is empty

    setLoading(true);
    setError(''); // Clear previous errors
    setWeatherData(null); // Clear previous data

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        setWeatherData(data); // Save the result
      } else {
        setError(data.message || "City not found!");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Failed to fetch weather data. Please try again.");
    }
    setLoading(false);
  };

  return (<div>
    <p>{city}</p>
    <Searchbar setCity={setCity} fetchWeather={fetchWeather} />
    {error && <ErrorMessage message={error} />}
    {loading && <p>Loading...</p>}
    {weatherData && <DisplayWeather data={weatherData} />}
  </div>
  )
}



export default App;
