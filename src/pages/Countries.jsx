import CountryCard from "../components/CountryCard"; 

function Countries({countries, loading, error, favourites, onAddFavourite}) {

    if (loading === true) {
        return (<p>Loading...</p>)
    }

    if (error !== null) {
        return (<p>{error}</p>)
    }

    return (
        <>
        <h1>Countries Explorer</h1>
        <p>Favourites: {favourites.length}</p>
        {
            countries.map(country => {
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