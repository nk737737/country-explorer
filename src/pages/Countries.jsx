import CountryCard from "../components/CountryCard"; 
import {useState} from "react"; 

function Countries({countries, loading, error, favourites, onAddFavourite}) {

    const [selectedRegion, setSelectedRegion] = useState("All");
    const [searchedCountry, setSearchedCountry] = useState("");

    if (loading === true) {
        return (<p>Loading...</p>)
    }

    if (error !== null) {
        return (<p>{error}</p>)
    }

    const filteredCountries = selectedRegion === "All" 
            ? countries 
            : countries.filter(country => country.region === selectedRegion)

    const searchedCountries = filteredCountries.filter(country => {
        const name = country.name.common.toLowerCase()
        const query = searchedCountry.toLowerCase()

        return name.includes(query)
})

    return (
        <>

        <h1>Countries Explorer</h1>
        <p>Favourites: {favourites.length}</p>
         <select value={selectedRegion}
         onChange={(event) => setSelectedRegion(event.target.value)}> 
         
            <option value="All">All</option>
            <option value="Europe">Europe</option>
            <option value="Asia">Asia</option>
            <option value="Africa">Africa</option>
            <option value="Americas">Americas</option>
            <option value="Oceania">Oceania</option>
        </select>
        <input
            type="text"
            placeholder="Search country.."
            value={searchedCountry}
            onChange={(event) => setSearchedCountry(event.target.value)}
        />
        <p>Selected region: {selectedRegion}</p>
        <p>Selected Country: {searchedCountry}</p>
        {
            searchedCountries.map(country => {
                return <CountryCard 
                name={country.name.common}
                capital={country.capital?.[0]?? "Not available"}
                region={country.region}
                population={country.population}
                onAddFavourite={onAddFavourite}
                key={country.cca3}
                code={country.cca3}
             />
            }
            )
        }
       </>
    )
}

export default Countries