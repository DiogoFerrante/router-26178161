import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Cadastro({ adicionarRegistro }) {

    // Estados responsáveis por controlar os quatro campos do formulário.
    const [nome, setNome] = useState("");
    const [idade, setIdade] = useState("");
    const [especie, setEspecie] = useState("");
    const [tutor, setTutor] = useState("");

    // Estado responsável por armazenar a mensagem de erro da idade.
    const [erroIdade, setErroIdade] = useState("");

    // Permite navegar para outra página depois de cadastrar o pet.
    const navigate = useNavigate();

    // Função executada quando o formulário é enviado.
    function salvarPet(event) {

        event.preventDefault();

        // Verifica se a idade é maior que zero.
        if (Number(idade) <= 0) {
            setErroIdade("A idade deve ser maior que zero.");
            return;
        }

        setErroIdade("");

        // Cria o objeto com os dados do novo pet.
        const novoRegistro = {
            id: Date.now(),
            nome: nome.trim(),
            idade: Number(idade),
            especie,
            tutor: tutor.trim()
        };

        // Envia o novo pet para a função recebida do App.jsx.
        adicionarRegistro(novoRegistro);

        // Redireciona para a página de visualização.
        navigate("/pets");
    }

    return (
        <div className="pagina-cadastro">

            <h1>Cadastrar novo pet</h1>

            <p>Preencha os dados do animal abaixo.</p>

            <form onSubmit={salvarPet}>

                <div className="campo">
                    <label htmlFor="nome">Nome do pet:</label>

                    <input
                        id="nome"
                        type="text"
                        value={nome}
                        onChange={(event) => setNome(event.target.value)}
                        placeholder="Digite o nome do pet"
                        required
                    />
                </div>

                <div className="campo">
                    <label htmlFor="idade">Idade (anos):</label>

                    <input
                        id="idade"
                        type="number"
                        min="1"
                        step="1"
                        value={idade}
                        onChange={(event) => {
                            setIdade(event.target.value);
                            setErroIdade("");
                        }}
                        placeholder="Digite a idade"
                        required
                    />

                    {erroIdade && (
                        <p className="mensagem-erro">{erroIdade}</p>
                    )}
                </div>

                <div className="campo">
                    <label htmlFor="especie">Espécie:</label>

                    <select
                        id="especie"
                        value={especie}
                        onChange={(event) => setEspecie(event.target.value)}
                        required
                    >
                        <option value="">Selecione a espécie</option>
                        <option value="Cão">Cão</option>
                        <option value="Gato">Gato</option>
                        <option value="Ave">Ave</option>
                    </select>
                </div>

                <div className="campo">
                    <label htmlFor="tutor">Tutor:</label>

                    <input
                        id="tutor"
                        type="text"
                        value={tutor}
                        onChange={(event) => setTutor(event.target.value)}
                        placeholder="Digite o nome do tutor"
                        required
                    />
                </div>

                <button type="submit">
                    Salvar Pet
                </button>

            </form>

        </div>
    );
}

export default Cadastro;