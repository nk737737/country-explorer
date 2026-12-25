import { Link } from "react-router-dom";

function NotFound() {
    return <>
        <h1>404</h1>
        <p>Page not found</p>
        <Link to="/">Back to Home</Link>
    </>
}

export default NotFound