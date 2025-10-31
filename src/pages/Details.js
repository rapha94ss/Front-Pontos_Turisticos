import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [spot, setSpot] = useState(null);

  useEffect(() => {
    api.get(`/tourist-spots/${id}`)
      .then(res => setSpot(res.data))
      .catch(() => setSpot(null));
  }, [id]);

  if (spot === null) return <p>Carregando...</p>;

  return (
    <div>
      <h2>{spot.name}</h2>
      <p><b>Descrição:</b> {spot.description}</p>
      <p><b>Localização:</b> {spot.location}</p>
      <p><b>Cidade/Estado:</b> {spot.city} - {spot.state}</p>
      <p><b>Data de Inclusão:</b> {new Date(spot.createdAt).toLocaleString()}</p>
      <button onClick={() => navigate(-1)}>Voltar</button>
    </div>
  );
}