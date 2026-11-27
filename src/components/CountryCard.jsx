function CountryCard(props) {
    return (
        <>
        <h2>Country: {props.name} </h2>
        <p>Capital: {props.capital}</p>
        <p>Region: {props.region}</p>
        </>
    )
}
export default CountryCard