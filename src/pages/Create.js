import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { getStates, getCitiesByUf } from "../api/ibge";
import {
  Container, Paper, Grid, TextField, Button, MenuItem, Select, InputLabel, FormControl,
  Snackbar, Alert, CircularProgress, Box
} from "@mui/material";

export default function Create() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", description: "", location: "", city: "", state: "" });
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loadingStates, setLoadingStates] = useState(true);
  const [loadingCities, setLoadingCities] = useState(false);
  const [error, setError] = useState("");
  const [openSnack, setOpenSnack] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const s = await getStates();
        if (!mounted) return;
        setStates(s);
      } catch {
        if (!mounted) return;
        setStates([]);
      } finally {
        if (mounted) setLoadingStates(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!form.state) { setCities([]); return; }
    setLoadingCities(true);
    let mounted = true;
    (async () => {
      try {
        const c = await getCitiesByUf(form.state);
        if (!mounted) return;
        setCities(c);
      } catch {
        if (!mounted) return;
        setCities([]);
      } finally {
        if (mounted) setLoadingCities(false);
      }
    })();
    return () => { mounted = false; };
  }, [form.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.description || !form.location || !form.city || !form.state) {
      setError("Preencha todos os campos.");
      return;
    }
    if (form.description.length > 100) {
      setError("Descrição deve ter no máximo 100 caracteres.");
      return;
    }

    try {
      setSubmitting(true);
      await api.post("/tourist-spots", form);
      setOpenSnack(true);
      setTimeout(() => navigate("/"), 800);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Erro ao cadastrar.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField fullWidth label="Nome" name="name" value={form.name} onChange={handleChange} required />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Descrição"
                name="description"
                value={form.description}
                onChange={handleChange}
                helperText={`${form.description.length}/100`}
                inputProps={{ maxLength: 100 }}
                required
              />
            </Grid>

            <Grid item xs={12}>
              <TextField fullWidth label="Localização" name="location" value={form.location} onChange={handleChange} required />
            </Grid>

            <Grid item xs={12} sm={12} md={4}>
              <FormControl fullWidth sx={{ minWidth: 150 }}>
                <InputLabel id="state-label">UF</InputLabel>
                <Select
                  labelId="state-label"
                  label="UF"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  required
                >
                  {loadingStates ? (
                    <MenuItem value=""><em>Carregando...</em></MenuItem>
                  ) : states.length === 0 ? (
                    <MenuItem value=""><em>Sem dados</em></MenuItem>
                  ) : (
                    states.map(s => <MenuItem key={s.sigla} value={s.sigla}>{s.nome} ({s.sigla})</MenuItem>)
                  )}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={12} md={12}>
              <FormControl fullWidth sx={{ minWidth: 150 }}>
                <InputLabel id="city-label">Cidade</InputLabel>
                <Select
                  labelId="city-label"
                  label="Cidade"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                >
                  {loadingCities ? (
                    <MenuItem value=""><em>Carregando...</em></MenuItem>
                  ) : cities.length === 0 ? (
                    <MenuItem value=""><em>Selecione UF</em></MenuItem>
                  ) : (
                    cities.map(c => <MenuItem key={c.id} value={c.nome}>{c.nome}</MenuItem>)
                  )}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sx={{ display: "flex", gap: 1 }}>
              <Button type="submit" variant="contained" disabled={submitting}>
                {submitting ? <CircularProgress size={20} /> : "Cadastrar"}
              </Button>
              <Button variant="outlined" onClick={() => navigate(-1)}>Cancelar</Button>
              {error && <Alert severity="error" sx={{ ml: 2 }}>{error}</Alert>}
            </Grid>
          </Grid>
        </form>
      </Paper>

      <Snackbar open={openSnack} autoHideDuration={2000} onClose={() => setOpenSnack(false)}>
        <Alert severity="success">Ponto turístico cadastrado com sucesso</Alert>
      </Snackbar>
    </Container>
  );
}