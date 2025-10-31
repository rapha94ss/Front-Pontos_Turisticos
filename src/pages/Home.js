import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

export default function Home() {
  const [spots, setSpots] = useState([]);
  const [term, setTerm] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [totalEmpty, setTotalEmpty] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams({ term: term || "", page, pageSize }).toString();
    api.get(`/tourist-spots?${q}`)
      .then(res => {
        // Assumimos que sua API retorna lista direta; se retornar {items,total}, ajuste aqui.
        const data = res.data;
        setSpots(Array.isArray(data) ? data : data.items || []);
        setTotalEmpty(Array.isArray(data) ? (data.length === 0) : ((data.items || []).length === 0));
      })
      .catch(() => {
        setSpots([]);
        setTotalEmpty(true);
      });
  }, [term, page, pageSize]);

  return (
    <div>
      <h1>Pontos Turísticos</h1>
      <div style={{ marginBottom: 12 }}>
        <input
          placeholder="Digite um termo para buscar (nome, descrição, localização)..."
          value={term}
          onChange={e => { setTerm(e.target.value); setPage(1); }}
          style={{ width: "60%", padding: 8 }}
        />
      </div>

      {totalEmpty ? (
        <p>Não encontrei nenhum resultado para a sua busca :(</p>
      ) : (
        <ul>
          {spots.map(s => (
            <li key={s.id} style={{ marginBottom: 10 }}>
              <strong>{s.name}</strong> — {s.location} — {s.city}/{s.state} {" "}
              <Link to={`/details/${s.id}`}>ver detalhes</Link>
            </li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: 16 }}>
        <button onClick={() => setPage(p => Math.max(1, p - 1))}>Voltar</button>
        <span style={{ margin: "0 12px" }}>Página {page}</span>
        <button onClick={() => setPage(p => p + 1)}>Avançar</button>
      </div>
    </div>
  );
}