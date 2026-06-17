import { BrowserRouter, Routes, Route } from "react-router-dom";

import NavBar from "./components/NavBar/NavBar";

import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Cadastro from "./pages/Cadastro";
import Listagem from "./pages/Listagem";
import Editar from "./pages/Editar";

function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/sobre"
            element={<Sobre />}
          />

          <Route
            path="/cadastro"
            element={<Cadastro />}
          />

          <Route
            path="/series"
            element={<Listagem />}
          />

          <Route
            path="/editar/:id"
            element={<Editar />}
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;