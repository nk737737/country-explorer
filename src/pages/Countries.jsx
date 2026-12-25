import CountryCard from "../components/CountryCard";
import { useState } from "react";

function Countries({ countries, loading, error, favourites, onAddFavourite }) {

    const [selectedRegion, setSelectedRegion] = useState("All");
    const [searchedCountry, setSearchedCountry] = useState("");

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>{error}</p>;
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
            <form onSubmit={(event) => event.preventDefault()}>
                <button
                    type="button"
                    onClick={() => {
                        setSelectedRegion("All")
                        setSearchedCountry("");
                    }}>
                    Reset
                </button>
                <select value={selectedRegion}
                    onChange={(event) => setSelectedRegion(event.target.value)}
                    aria-label="Filter by region">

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
                    aria-label="Search countries by name"
                />
            </form>

            {searchedCountries.length === 0 && <p>No countries found.</p>}

            <div className="countries-grid">
                {
                    searchedCountries.map(country => {
                        return <CountryCard
                            name={country.name.common}
                            capital={country.capital?.[0] ?? "Not available"}
                            region={country.region}
                            population={country.population}
                            onAddFavourite={onAddFavourite}
                            key={country.cca3}
                            code={country.cca3}
                        />
                    }
                    )
                }
            </div>

        </>
    )
}

export default Countries