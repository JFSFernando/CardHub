produtos3
const { useState } = React;

function PesquisaReact() {

    const [texto, setTexto] = useState("");

    function pesquisar(valor) {

        setTexto(valor);

        const linhas = document.querySelectorAll("#listaProdutos tr");

        linhas.forEach(linha => {

            const produto = linha.children[1]
                .textContent
                .toLowerCase();

            linha.style.display =
                produto.includes(valor.toLowerCase())
                ? ""
                : "none";

        });

    }

    return (

        <input
            id="pesquisa"
            className="pesquisa"
            type="text"
            placeholder="Pesquisar produto..."
            value={texto}
            onChange={(e) => pesquisar(e.target.value)}
        />

    );

}

ReactDOM.createRoot(
    document.getElementById("reactPesquisa")
).render(<PesquisaReact />);