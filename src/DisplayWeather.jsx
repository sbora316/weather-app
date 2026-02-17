
function DisplayWeather({data}){
    
    return(<div>
                <h2>{data.name}, {data.sys.country}</h2>
                <h3>Temparature: {data.main.temp}°C</h3>
                <h3>Humidity: {data.main.humidity}</h3>
                <h3>Description: {data.weather[0].description}</h3>

           </div>)
}

export default DisplayWeather;