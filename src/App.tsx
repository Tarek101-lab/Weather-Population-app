import { useState } from "react";
import MainContainer from "./components/weather-components/maincontainer";
import Search from "./components/search";
import "./App.css";

function App() {
  const [responce, setResponce] = useState<{ weather?: any; population?: any }>(
    {},
  );
  const [searchInput, setSearchInput] = useState("");

  async function getData() {
    try {
      const API_KEY = "592b44a370ec8d850fe154c0189a64c4";

      const [weatherRes] = await Promise.all([
        fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${searchInput}&appid=${API_KEY}&units=metric`,
        ),
        ,
      ]);
      
      const weatherData = await weatherRes.json();
      const countrycode = weatherData?.sys?.country;

      const [populationRes] =  await Promise.all([
      fetch(
          `https://restcountries.com/v3.1/name/${countrycode}?fields=population`,
        ),
      ]);
      const populationData = await populationRes.json();

      console.log(weatherData);
      console.log(populationData);

      setResponce({
        weather: weatherData,
        population: populationData[0],
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  function handleSearchInput(event: React.ChangeEvent<HTMLInputElement>) {
    setSearchInput(event.target.value);
  }

  if (!responce?.weather || !responce.weather.main) {
    return <Search onSearchInput={handleSearchInput} onSearch={getData} />;
  }
  const { main, wind, clouds } = responce.weather;
  let bgImageUrl = "";
  if (clouds?.all >= 90 && wind?.speed > 10) {
    bgImageUrl = "/storm.jpg";
  } else if (main?.temp < 2) {
    bgImageUrl = "/snow.jpg";
  } else if (main?.humidity > 85) {
    bgImageUrl = "/pouring.jpg";
  } else if (main?.temp > 30 && clouds?.all < 20) {
    bgImageUrl = "/hot.jpg";
  } else if (clouds?.all > 50) {
    bgImageUrl = "/cloudy.jpg";
  } else if (main?.humidity > 50) {
    bgImageUrl = "/rainy.jpg";
  } else if (main?.temp >= 20 && main?.temp <= 30) {
    bgImageUrl = "/sunny.jpg";
  } else {
    bgImageUrl = "/partial.jpg";
  }
  return (
    <div
      style={{
        backgroundImage: `url(${bgImageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container">
        <Search onSearchInput={handleSearchInput} onSearch={getData} />
        <MainContainer
          weatherData={responce?.weather}
          searchInput={searchInput}
          populationData={responce?.population}
        />
      </div>
    </div>
  );
}

export default App;
