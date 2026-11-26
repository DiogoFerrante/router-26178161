import { NavLink } from "react-router-dom";

function Navbar({ quantidade }) {

    return (
        <nav className="navbar">

            {/* Link para a página inicial. */}
            <NavLink to="/" end>
                Home
            </NavLink>

            {/* Link para o formulário de cadastro. */}
            <NavLink to="/pets/novo">
                Novo Pet
            </NavLink>

            {/* Link para a lista, mostrando a quantidade de pets. */}
            <NavLink to="/pets">
                Pets cadastrados ({quantidade})
            </NavLink>

        </nav>
    );
}

export default Navbar;