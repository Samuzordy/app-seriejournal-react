import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link
          className="navbar-brand"
          to="/"
        >
          🎬
        </Link>

        <div className="navbar-nav">
          <Link
            className="nav-link"
            to="/"
          >
            Home
          </Link>

          <Link
            className="nav-link"
            to="/sobre"
          >
            Sobre
          </Link>

          <Link
            className="nav-link"
            to="/cadastro"
          >
            Cadastro
          </Link>

          <Link
            className="nav-link"
            to="/series"
          >
            Séries
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default NavBar;