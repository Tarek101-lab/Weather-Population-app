function Weatherinfo({ weatherData }: { weatherData: any }) {
  if (!weatherData || !weatherData.main) {
    return <div className="container-weather">No weather data available.</div>;
  }
  const { name, main, wind, sys, clouds } = weatherData;
  let weatherIconUrl = "";
  if (
    weatherData.weather &&
    weatherData.weather[0] &&
    weatherData.weather[0].icon
  ) {
    weatherIconUrl = `http://openweathermap.org/img/wn/${weatherData.weather[0].icon}.png`;
  }

  return (
    <div className="weather-container">
      <div className="weather-title">
        <h2>
          {name}, {sys?.country}
        </h2>
        {weatherIconUrl && <img src={weatherIconUrl} alt="Weather icon" />}
      </div>
      <p>Temperature: {main?.temp}°C</p>
      <p>Humidity: {main?.humidity}%</p>
      <p>Wind Speed: {wind?.speed} m/s</p>
      <p>Cloudiness: {clouds?.all}%</p>
    </div>
  );
}

export default Weatherinfo;
