import { Link } from 'react-router-dom'

function CountryCard({ name, capital, region, population, code, onAddFavourite, onRemoveFavourite }) {
    return (
        <div className="country-card">
            <h2>Country: <Link to={`/country/${code}`}>{name}</Link> </h2>
            <p>Capital: {capital}</p>
            <p>Region: {region}</p>
            <p>Population: {population}</p>
            {onAddFavourite && (<button onClick={() => onAddFavourite(code)}>
                Add to favourites
            </button>
            )}
            {onRemoveFavourite && (<button onClick={() => onRemoveFavourite(code)}>
                Remove from favourites
            </button>
            )}
        </div>
    )
}
export default CountryCard