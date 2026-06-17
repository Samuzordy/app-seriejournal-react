import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function Editar() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [titulo, setTitulo] = useState("");
  const [temporadas, setTemporadas] = useState("");
  const [lancamento, setLancamento] = useState("");
  const [diretor, setDiretor] = useState("");
  const [produtora, setProdutora] = useState("");
  const [categoria, setCategoria] = useState("");
  const [dataAssistida, setDataAssistida] = useState("");

  useEffect(() => {
    buscarSerie();
  }, []);

  const buscarSerie = async () => {
    try {
      const resposta = await axios.get(
        `http://localhost:5000/series/${id}`
      );

      const serie = resposta.data;

      setTitulo(serie.title);
      setTemporadas(serie.seasons);
      setLancamento(serie.releaseDate);
      setDiretor(serie.director);
      setProdutora(serie.production);
      setCategoria(serie.category);
      setDataAssistida(serie.watchedAt);

    } catch (erro) {
      console.error(
        "Erro ao buscar série:",
        erro
      );
    }
  };

  const salvarEdicao = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        "http://localhost:5000/series",
        {
          id: Number(id),
          title: titulo,
          seasons: Number(temporadas),
          releaseDate: lancamento,
          director: diretor,
          production: produtora,
          category: categoria,
          watchedAt: dataAssistida,
        }
      );

      navigate("/series");

    } catch (erro) {
      console.error(
        "Erro ao editar série:",
        erro
      );
    }
  };

  return (
    <div className="page-container">
      <h1>Editar Série</h1>

      <form onSubmit={salvarEdicao}>
        <label>Título</label>
        <input
          type="text"
          value={titulo}
          onChange={(e) =>
            setTitulo(e.target.value)
          }
        />

        <label>Número de Temporadas</label>
        <input
          type="number"
          value={temporadas}
          onChange={(e) =>
            setTemporadas(e.target.value)
          }
        />

        <label>Data de Lançamento</label>
        <input
          type="date"
          value={lancamento}
          onChange={(e) =>
            setLancamento(e.target.value)
          }
        />

        <label>Diretor</label>
        <input
          type="text"
          value={diretor}
          onChange={(e) =>
            setDiretor(e.target.value)
          }
        />

        <label>Produtora</label>
        <input
          type="text"
          value={produtora}
          onChange={(e) =>
            setProdutora(e.target.value)
          }
        />

        <label>Categoria</label>
        <input
          type="text"
          value={categoria}
          onChange={(e) =>
            setCategoria(e.target.value)
          }
        />

        <label>Data Assistida</label>
        <input
          type="date"
          value={dataAssistida}
          onChange={(e) =>
            setDataAssistida(e.target.value)
          }
        />

        <button type="submit">
          Salvar Alterações
        </button>
      </form>
    </div>
  );
}

export default Editar;