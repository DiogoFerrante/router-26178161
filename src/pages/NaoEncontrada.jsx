
import { Link, useLocation } from "react-router-dom";

function NaoEncontrada() {
    const localizacao = useLocation();

    return (
        <div>
            <h1>Página não encontrada!</h1>

            <p>O caminho {localizacao.pathname} não existe.</p>

            <Link to="/">Voltar para Home</Link>
        </div>
    );
}

export default NaoEncontrada;
