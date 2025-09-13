import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import FormHelperText from '@mui/material/FormHelperText';
import { useState } from 'react';

export default function WeatherApp({ setUpdateValue }) {
    let [city, setCity] = useState("");
    const [error, setError] = useState("");
    let API_URL = "http://api.weatherapi.com/v1/current.json";
    let API_KEY = "7aa2f679dff447f5b76172657252508";

    async function fetchData() {

        try {
            let response = await fetch(`${API_URL}?key=${API_KEY}&q=${city}&units=matric`);
            if (!response.ok) {
                throw new Error("City not found!");
            }
            let jsonResponse = await response.json();
            let result = {
                temp: jsonResponse.current.temp_c,
                feelslike_c: jsonResponse.current.feelslike_c,
                humidity: jsonResponse.current.humidity,
                wind_kph: jsonResponse.current.wind_kph,
                wind_dir: jsonResponse.current.wind_dir,
                name: jsonResponse.location.name,
                region: jsonResponse.location.region,
                localtime: jsonResponse.location.localtime,
                mausam: jsonResponse.current.condition.text
            }
            // console.log(result);
            return result;
        } catch (err) {
            console.error(err);
            throw err;
        }

    }


    function handleChange(event) {
        setCity(event.target.value);
    }
    async function handleSubmit(event) {
        try {
            event.preventDefault();
            setCity("");
            let newInfo = await fetchData()
            setUpdateValue(newInfo);
            setError("");
        } catch (err) {
            setUpdateValue(null);
            setError(err.message || "something went wrong!");
        }


    }
    return (
        <>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="city" variant="outlined" value={city} onChange={handleChange} required error={!!error} />
                <br /><br />
                {error && <FormHelperText error>{error}</FormHelperText>}
                <Button variant="contained" type='submit'>
                    Search
                </Button>

            </form>
        </>
    )
}