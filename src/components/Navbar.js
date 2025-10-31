import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 12, background: "#f5f5f5" }}>
      <Link to="/">Início</Link> |{" "}
      <Link to="/create">Cadastrar Ponto Turístico</Link>
    </nav>
  );
}