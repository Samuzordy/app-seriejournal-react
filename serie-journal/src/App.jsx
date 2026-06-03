import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import NavBar from "./components/NavBar/NavBar";

import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Cadastro from "./pages/Cadastro";
import Listagem from "./pages/Listagem";
import Editar from "./pages/Editar";

import mockSeries from "./data/mockSeries";

function App() {
  const [series, setSeries] = useState(mockSeries);

  return (
    <BrowserRouter>
      <NavBar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/sobre" element={<Sobre />} />

          <Route
            path="/editar/:id"
            element={
              <Editar
                series={series}
                setSeries={setSeries}
              />
            }
          />

          <Route
            path="/cadastro"
            element={
              <Cadastro
                series={series}
                setSeries={setSeries}
              />
            }
          />

          <Route
            path="/series"
            element={
              <Listagem
                series={series}
                setSeries={setSeries}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
