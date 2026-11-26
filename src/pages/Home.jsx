function Home({ quantidade }) {

    // Recebe do App.jsx a quantidade atual de pets cadastrados.

    return (
        <div>
            <h1>Pet shop — Diogo</h1>

            <h2>Bem-vindo ao sistema!</h2>

            <p>Gerencie os animais cadastrados no pet shop.</p>

            <h3>Total de pets cadastrados: {quantidade}</h3>
        </div>
    );
}

export default Home;