function Searchbar({ setCity, fetchWeather }) {

    const handleChange = (event)=>{
        setCity(event.target.value)
    }

    return (<div> 
                <div>
                    <input type="text" placeholder="Enter city" onChange={handleChange}></input>
                    <button onClick={fetchWeather}>Search</button>
                </div>
           </div>
)}

export default Searchbar;

