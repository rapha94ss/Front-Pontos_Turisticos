import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

// Lista estática de UFs (padrão); usar webservice é opcional
const UFS = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"];

export default function Create() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", description: "", location: "", city: "", state: ""
  });
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validações rápidas no frontend
    if (!form.name || !form.description || !form.location || !form.city || !form.state) {
      setError("Preencha todos os campos.");
      return;
    }
    if (form.description.length > 100) {
      setError("Descrição deve ter no máximo 100 caracteres.");
      return;
    }
    if (form.state.length !== 2) {
      setError("UF deve ter 2 caracteres.");
      return;
    }

    try {
      setSubmitting(true);
      await api.post("/tourist-spots", form);
      // após criar, volta para listagem
      navigate("/");
    } catch (ex) {
      setError("Erro ao cadastrar. Verifique o backend e CORS.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Cadastrar Ponto Turístico</h2>
      {error && <div style={{ color: "red", marginBottom: 8 }}>{error}</div>}
      <div><input name="name" placeholder="Nome" value={form.name} onChange={handleChange} required /></div>
      <div><input name="description" placeholder="Descrição (máx 100)" value={form.description} maxLength={100} onChange={handleChange} required /></div>
      <div><input name="location" placeholder="Localização (endereço ou referência)" value={form.location} onChange={handleChange} required /></div>
      <div><input name="city" placeholder="Cidade" value={form.city} onChange={handleChange} required /></div>
      <div>
        <select name="state" value={form.state} onChange={handleChange} required>
          <option value="">UF</option>
          {UFS.map(u => <option key={u} value={u}>{u}</option>)}
        </select>
      </div>
      <div style={{ marginTop: 8 }}>
        <button type="submit" disabled={submitting}>Cadastrar</button>
      </div>
    </form>
  );
}