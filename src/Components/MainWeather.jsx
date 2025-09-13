import { useState } from "react";
import ResultBox from "./ResultBox";
import WeatherApp from "./Weatherapp";

export default function () {
    let [weatherData, setWeatherData] = useState()
    function setUpdateValue(info) {
        setWeatherData(info);
    }
    return (
        <>
            <h2>Weather App By Suraj!</h2>
            <WeatherApp setUpdateValue={setUpdateValue} />
            {weatherData && <ResultBox info={weatherData} />}

        </>
    )
}