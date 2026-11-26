import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Rodape from "./components/Rodape";

import Home from "./pages/Home";
import Cadastro from "./pages/Cadastro";
import Visualizacao from "./pages/Visualizacao";
import NaoEncontrada from "./pages/NaoEncontrada";

function App() {

    const [registros, setRegistros] = useState([
        {
            id: 1,
            nome: "Rex",
            idade: 5,
            especie: "Cão",
            tutor: "Carlos"
        },
        {
            id: 2,
            nome: "Mimi",
            idade: 3,
            especie: "Gato",
            tutor: "Ana"
        },
        {
            id: 3,
            nome: "Luna",
            idade: 2,
            especie: "Ave",
            tutor: "Diogo Antonio Ferrante - RA 26178161"
        }
    ]);

    function adicionarRegistro(novoRegistro) {
        setRegistros((listaAtual) => [
            ...listaAtual,
            novoRegistro
        ]);
    }

    return (
        <div className="app">

            <Navbar quantidade={registros.length} />

            <main className="conteudo">

                <Routes>

                    <Route
                        path="/"
                        element={
                            <Home quantidade={registros.length} />
                        }
                    />

                    <Route
                        path="/pets/novo"
                        element={
                            <Cadastro adicionarRegistro={adicionarRegistro} />
                        }
                    />

                    <Route
                        path="/pets"
                        element={
                            <Visualizacao
                                title="Pets cadastrados"
                                registros={registros}
                            />
                        }
                    />

                    <Route
                        path="*"
                        element={<NaoEncontrada />}
                    />

                </Routes>

            </main>

            <Rodape />

        </div>
    );
}

export default App;