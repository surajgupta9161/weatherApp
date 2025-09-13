import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./ResultBox.css";
import barish from "../assets/barish.jpeg"
export default function ResultBox({ info }) {
    return (
        <>
            <div className='resultContainer'>
                <h2>Weather Details</h2>
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image={barish}
                        title="green iguana"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.name}
                        </Typography>
                        <Typography variant="body2" component="div" sx={{ color: 'text.secondary' }}>
                            <div>Temprature : <b>{info.temp}</b>&deg;C</div>
                            <div> feelslike_c : <b>{info.feelslike_c}</b>&deg;C </div>
                            <div>humidity : <b> {info.humidity}</b></div>
                            <div> wind_kph : <b>{info.wind_kph}</b> </div>
                            <div> wind_dir : <b>{info.wind_dir}</b></div>
                            {/* <div> name:{info.name} </div> */}
                            {/* <div> region:{info.region}</div> */}
                            <div> localtime : <b>{info.localtime}</b></div>
                            <div> The weather can be descried <i>{info.mausam}</i> feel like &deg;C </div>
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        </>
    )
}