import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function Editar({ series, setSeries }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const serie = series.find(
    (s) => s.id === Number(id)
  );

  const [titulo, setTitulo] = useState(
    serie?.titulo || ""
  );

  const [temporadas, setTemporadas] = useState(
    serie?.temporadas || ""
  );

  const [lancamento, setLancamento] = useState(
    serie?.lancamento || ""
  );

  const [diretor, setDiretor] = useState(
    serie?.diretor || ""
  );

  const [produtora, setProdutora] = useState(
    serie?.produtora || ""
  );

  const [categoria, setCategoria] = useState(
    serie?.categoria || ""
  );

  const [dataAssistida, setDataAssistida] = useState(
    serie?.dataAssistida || ""
  );

  const salvarEdicao = (e) => {
    e.preventDefault();

    const listaAtualizada = series.map((s) =>
      s.id === Number(id)
        ? {
            ...s,
            titulo,
            temporadas,
            lancamento,
            diretor,
            produtora,
            categoria,
            dataAssistida,
          }
        : s
    );

    setSeries(listaAtualizada);

    navigate("/series");
  };

  return (
    <div className="page-container">
      <h1>Editar Série</h1>

      <form onSubmit={salvarEdicao}>
        <label>Título</label>
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <label>Número de Temporadas</label>
        <input
          type="number"
          value={temporadas}
          onChange={(e) => setTemporadas(e.target.value)}
        />

        <label>Data de Lançamento</label>
        <input
          type="date"
          value={lancamento}
          onChange={(e) => setLancamento(e.target.value)}
        />

        <label>Diretor</label>
        <input
          type="text"
          value={diretor}
          onChange={(e) => setDiretor(e.target.value)}
        />

        <label>Produtora</label>
        <input
          type="text"
          value={produtora}
          onChange={(e) => setProdutora(e.target.value)}
        />

        <label>Categoria</label>
        <input
          type="text"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        />

        <label>Data Assistida</label>
        <input
          type="date"
          value={dataAssistida}
          onChange={(e) => setDataAssistida(e.target.value)}
        />

        <button type="submit">
          Salvar Alterações
        </button>
      </form>
    </div>
  );
}

export default Editar;