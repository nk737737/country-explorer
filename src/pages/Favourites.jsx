import CountryCard from "../components/CountryCard";

function Favourites({ countries, favourites, onRemoveFavourite }) {

    const favouriteCountries = countries.filter(country =>
        favourites.includes(country.cca3)
    )

    return (
        <>
            <h1>My Favourites</h1>

            <p>{favourites.length === 0
                ? "You have no favourite countries yet."
                : `Total favourites: ${favourites.length}`
            }</p>
            <div className="countries-grid">
                {favouriteCountries.map(country => {
                    return <CountryCard
                        name={country.name.common}
                        capital={country.capital?.[0] ?? "Not available"}
                        region={country.region}
                        population={country.population}
                        key={country.cca3}
                        code={country.cca3}
                        onRemoveFavourite={onRemoveFavourite}
                    />
                })
                }
            </div>
        </>
    )
}

export default Favourites