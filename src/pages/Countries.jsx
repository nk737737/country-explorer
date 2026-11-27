import {useState, useEffect} from "react"; 
import CountryCard from "../components/CountryCard"; 

function Countries(props) {
   const [countries, setCountries] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

useEffect(() => {
    async function fetchCountries() {
        try {
            const response = await fetch("https://pw-d20261017a29.plainwork-apps.workers.dev/v3.1/all?fields=name,capital,population,flags,region,cca3");
            if (!response.ok) {
                throw new Error("Failed to load countries");
            }
            const data = await response.json();
            setCountries(data);
            console.log(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }
     fetchCountries();
}, [])

    if (loading === true) {
        return (<p>Loading...</p>)
    }

    if (error !== null) {
        return (<p>{error}</p>)
    }

    return (
        <>
        <h1>Countries Explorer</h1>
        {
            countries.map(country => {
                return <CountryCard 
                name={country.name.common}
                capital={country.capital[0]}
                region={country.region}
                key={country.cca3}
             />
            }
            )
        }
       </>
    )
}

export default Countries