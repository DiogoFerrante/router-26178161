
import { Link } from "react-router-dom";

function Visualizacao({ title, registros }) {

    // O título e os registros são recebidos do App.jsx.
    // O map percorre a lista e cria um card para cada pet.

    return (
        <div>
            <h1>{title}</h1>

            {registros.length === 0 ? (

                <div>
                    <p>Nenhum pet cadastrado ainda.</p>

                    <Link to="/pets/novo">
                        Cadastrar primeiro pet
                    </Link>
                </div>

            ) : (

                <div className="grade-pets">

                    {registros.map((registro) => (

                        <div className="card-pet" key={registro.id}>

                            <h2>{registro.nome}</h2>

                            <p><strong>Idade:</strong> {registro.idade} anos</p>

                            <p><strong>Espécie:</strong> {registro.especie}</p>

                            <p><strong>Tutor:</strong> {registro.tutor}</p>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default Visualizacao;
