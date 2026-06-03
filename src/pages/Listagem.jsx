import { Link } from "react-router-dom";

function Listagem({ series, setSeries }) {
  const excluirSerie = (id) => {
    const novaLista = series.filter(
      (serie) => serie.id !== id
    );

    setSeries(novaLista);
  };

  return (
    <div className="page-container">
      <h1>Lista de Séries</h1>

      {series.map((serie) => (
        <div
          key={serie.id}
          className="serie-item"
        >
          <span><strong>{serie.titulo}</strong></span>

          <span>•</span>

          <span>{serie.temporadas} temporadas</span>

          <span>•</span>

          <span>{serie.categoria}</span>

          <span>•</span>

          <span>Diretor: {serie.diretor}</span>

          <span>•</span>

          <span>{serie.produtora}</span>

          <span>•</span>

          <span>Lançamento: {serie.lancamento}</span>

          <span>•</span>

          <span>Assistida: {serie.dataAssistida}</span>

          <Link to={`/editar/${serie.id}`}>
            <button>Editar</button>
          </Link>

          <button
            onClick={() => excluirSerie(serie.id)}
          >
            Excluir
          </button>
        </div>
      ))}
    </div>
  );
}

export default Listagem;