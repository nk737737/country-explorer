import {Link} from 'react-router-dom'

function CountryCard(props) {
    return (
        <div className="country-card">
        <h2>Country: <Link to={`/country/${props.code}`}>{props.name}</Link> </h2>
        <p>Capital: {props.capital}</p>
        <p>Region: {props.region}</p>
        <p>Population: {props.population}</p>
        { props.onAddFavourite && (<button onClick={() => props.onAddFavourite(props.code)}>
            Add to favourites
            </button>
        )}
            { props.onRemoveFavourite && (<button onClick={() => props.onRemoveFavourite(props.code)}>
            Remove from favourites
            </button>
            )}
        </div>
    )
}
export default CountryCard