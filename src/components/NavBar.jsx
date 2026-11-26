
import { NavLink } from "react-router-dom";

function Navbar({ quantidade }) {
    return (
        <nav className="navbar">
            <NavLink to="/" end>
                Home
            </NavLink>

            <NavLink to="/pets/novo">
                Novo Pet
            </NavLink>

            <NavLink to="/pets">
                Pets cadastrados
            </NavLink>
        </nav>
    );
}

export default Navbar;
