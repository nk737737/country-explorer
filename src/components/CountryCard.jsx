import {Link} from 'react-router-dom'

function CountryCard(props) {
    return (
        <>
        <h2>Country: <Link to={`/country/${props.code}`}>{props.name}</Link> </h2>
        <p>Capital: {props.capital}</p>
        <p>Region: {props.region}</p>
        <p>Population: {props.population}</p>
        <button onClick={() => props.onAddFavourite(props.code)}>
            Add to favourites
            </button>
        </>
    )
}
export default CountryCard