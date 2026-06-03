import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Cadastro({ series, setSeries }) {
  const navigate = useNavigate();

  const [titulo, setTitulo] = useState("");
  const [temporadas, setTemporadas] = useState("");
  const [lancamento, setLancamento] = useState("");
  const [diretor, setDiretor] = useState("");
  const [produtora, setProdutora] = useState("");
  const [categoria, setCategoria] = useState("");
  const [dataAssistida, setDataAssistida] = useState("");

  const cadastrarSerie = (e) => {
    e.preventDefault();

    const novaSerie = {
      id: Date.now(),
      titulo,
      temporadas,
      lancamento,
      diretor,
      produtora,
      categoria,
      dataAssistida,
    };

    setSeries([...series, novaSerie]);

    navigate("/series");
  };

  return (
    <div className="page-container">
      <h1>Cadastro de Série</h1>

      <form onSubmit={cadastrarSerie}>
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
          Cadastrar Série
        </button>
      </form>
    </div>
  );
}

export default Cadastro;