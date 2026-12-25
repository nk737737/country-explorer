import { useParams } from "react-router-dom";

function CountryDetails({ countries, loading, error }) {

    const { code } = useParams();

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    const country = countries.find(item => item.cca3 === code);
    if (!country) return (
        <h1>Country not found</h1>
    )

    return (
        <>
            <h1>Country Details {country.name.common}</h1>
            <p>Capital {country.capital?.[0] ?? "Not available"}</p>
            <p>Population {country.population ?? "Not available"} </p>
            <p>Region {country.region ?? "Not available"} </p>
            {country.flags?.png
                ? <img src={country.flags.png} alt={`Flag of ${country.name.common}`} />
                : <p>Flag not available</p>
            }
        </>
    )
}
export default CountryDetails