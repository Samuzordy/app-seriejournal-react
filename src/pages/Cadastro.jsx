import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Cadastro() {
  const navigate = useNavigate();

  const [titulo, setTitulo] = useState("");
  const [temporadas, setTemporadas] = useState("");
  const [lancamento, setLancamento] = useState("");
  const [diretor, setDiretor] = useState("");
  const [produtora, setProdutora] = useState("");
  const [categoria, setCategoria] = useState("");
  const [dataAssistida, setDataAssistida] = useState("");

  const cadastrarSerie = async (e) => {
    e.preventDefault();

    const novaSerie = {
      title: titulo,
      seasons: Number(temporadas),
      releaseDate: lancamento,
      director: diretor,
      production: produtora,
      category: categoria,
      watchedAt: dataAssistida,
    };

    try {
      await axios.post(
        "http://localhost:5000/series",
        novaSerie
      );

      navigate("/series");
    } catch (erro) {
      console.error(
        "Erro ao cadastrar série:",
        erro
      );
    }
  };

  return (
    <div className="page-container">
      <h1>Cadastro de Série</h1>

      <form
        onSubmit={cadastrarSerie}
        className="d-flex flex-column gap-3"
      >
        <div>
          <label className="form-label">
            Título
          </label>

          <input
            type="text"
            className="form-control"
            value={titulo}
            onChange={(e) =>
              setTitulo(e.target.value)
            }
          />
        </div>

        <div>
          <label className="form-label">
            Número de Temporadas
          </label>

          <input
            type="number"
            className="form-control"
            value={temporadas}
            onChange={(e) =>
              setTemporadas(e.target.value)
            }
          />
        </div>

        <div>
          <label className="form-label">
            Data de Lançamento
          </label>

          <input
            type="date"
            className="form-control"
            value={lancamento}
            onChange={(e) =>
              setLancamento(e.target.value)
            }
          />
        </div>

        <div>
          <label className="form-label">
            Diretor
          </label>

          <input
            type="text"
            className="form-control"
            value={diretor}
            onChange={(e) =>
              setDiretor(e.target.value)
            }
          />
        </div>

        <div>
          <label className="form-label">
            Produtora
          </label>

          <input
            type="text"
            className="form-control"
            value={produtora}
            onChange={(e) =>
              setProdutora(e.target.value)
            }
          />
        </div>

        <div>
          <label className="form-label">
            Categoria
          </label>

          <input
            type="text"
            className="form-control"
            value={categoria}
            onChange={(e) =>
              setCategoria(e.target.value)
            }
          />
        </div>

        <div>
          <label className="form-label">
            Data Assistida
          </label>

          <input
            type="date"
            className="form-control"
            value={dataAssistida}
            onChange={(e) =>
              setDataAssistida(e.target.value)
            }
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
        >
          Cadastrar Série
        </button>
      </form>
    </div>
  );
}

export default Cadastro;