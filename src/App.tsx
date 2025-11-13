import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import type { WeatherData } from "./types";
import MainWeather from "./components/mainWeather";

function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [city, setCity] = useState("Tehran");

  const API_KEY = "5b5a3eb388ec33924aa663275e11fd86";

  useEffect(() => {
    axios
      .get<WeatherData>(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      )
      .then((res) => {
        console.log(res.data);
        setWeather(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [city]);

  const handleSearch = (searchedCity: string) => {
    setCity(searchedCity);
  };
  return (
    <>
      <Navbar onSearch={handleSearch} />

      <MainWeather weather={weather} />
    </>
  );
}

export default App;
