import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Countries from './pages/Countries.jsx'
import About from './pages/About.jsx'
import CountryDetails from './pages/CountryDetails.jsx'
import {useState, useEffect} from "react"; 

export function App() {

  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favourites, setFavourites] = useState([]);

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

console.log("App render");

function handleAddFavourite(code) {
  if (!favourites.includes(code)) {
    setFavourites([...favourites,code]);
  }
}

  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/countries">Countries</Link>
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/countries" element={<Countries countries={countries} loading={loading} error={error} favourites={favourites} onAddFavourite={handleAddFavourite} />} />
        <Route path="/about" element={<About />} />
        <Route path="/country/:code" element={<CountryDetails countries={countries} loading={loading} error={error} />} />
      </Routes>
    </BrowserRouter>
  )
}