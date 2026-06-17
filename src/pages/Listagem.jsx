import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Listagem() {
  const [series, setSeries] = useState([]);

  useEffect(() => {
    buscarSeries();
  }, []);

  const buscarSeries = async () => {
    try {
      const resposta = await axios.get(
        "http://localhost:5000/series"
      );

      setSeries(resposta.data);
    } catch (erro) {
      console.error(
        "Erro ao buscar séries:",
        erro
      );
    }
  };

  const excluirSerie = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/series/${id}`
      );

      buscarSeries();
    } catch (erro) {
      console.error(
        "Erro ao excluir série:",
        erro
      );
    }
  };

  return (
    <div className="page-container">
      <h1 className="mb-4">
        Lista de Séries
      </h1>

      <div className="row w-100">
        {series.map((serie) => (
          <div
            key={serie.id}
            className="col-md-4 mb-4"
          >
            <div className="card h-100 shadow-sm">
              <div className="card-body text-start">

                <h4 className="card-title mb-3">
                  {serie.title}
                </h4>

                <p>
                  <strong>
                    Número de temporadas:
                  </strong>{" "}
                  {serie.seasons}
                </p>

                <p>
                  <strong>
                    Data de Lançamento:
                  </strong>{" "}
                  {serie.releaseDate}
                </p>

                <p>
                  <strong>
                    Diretor:
                  </strong>{" "}
                  {serie.director}
                </p>

                <p>
                  <strong>
                    Produtora:
                  </strong>{" "}
                  {serie.production}
                </p>

                <p>
                  <strong>
                    Categoria:
                  </strong>{" "}
                  {serie.category}
                </p>

                <p>
                  <strong>
                    Data em que assistiu:
                  </strong>{" "}
                  {serie.watchedAt}
                </p>
              </div>

              <div className="card-footer bg-white border-0 d-flex justify-content-end gap-2">

                <Link
                  to={`/editar/${serie.id}`}
                >
                  <button className="btn btn-primary">
                    Editar
                  </button>
                </Link>

                <button
                  className="btn btn-danger"
                  onClick={() =>
                    excluirSerie(serie.id)
                  }
                >
                  Excluir
                </button>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Listagem;